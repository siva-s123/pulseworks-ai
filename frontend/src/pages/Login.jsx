import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useLocation, useNavigate } from "react-router-dom"
import axios from "axios"
import { loginSchema } from "../schemas/auth"
// import { socket } from '../socket';

const inputClass = "mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm font-normal focus:border-slate-700 focus:outline-none"
const errorClass = "mt-1 block text-xs font-normal text-red-600"

// ProtectedRoute redirects here when the user is not authenticated
const Login = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema), // zod checks the values against the schema
    defaultValues: { email: "", password: "" },
  })
  const navigate = useNavigate()
  const location = useLocation()

  // runs only when the values pass loginSchema
  // `data` is { email, password }
  const onSubmit = async (data) => {
    try {
      let loginApiUrl = import.meta.env.VITE_API_URL+"/api/auth/login";
      let res = await axios.post(loginApiUrl, data)
      // keep the token so the user stays logged in after a refresh
      localStorage.setItem("token", res.data.token)
      localStorage.setItem("user", JSON.stringify(res.data.user))

      navigate("/tasks", { replace: true })
    } catch (err) {
      setError("root", {
        message: "Login failed. Please try again.",
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 text-left">
      <h2 className="text-center text-sm text-slate-500">Log in to your account</h2>

      <label className="mt-4 block text-sm font-medium">
        Email
        <input
          type="email"
          autoComplete="email"
          className={inputClass}
          {...register("email")}
        />
        {errors.email && <span className={errorClass}>{errors.email.message}</span>}
      </label>

      <label className="mt-3 block text-sm font-medium">
        Password
        <input
          type="password"
          autoComplete="current-password"
          className={inputClass}
          {...register("password")}
        />
        {errors.password && <span className={errorClass}>{errors.password.message}</span>}
      </label>

      {errors.root && <p className="mt-3 text-sm text-red-600">{errors.root.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 w-full rounded-md bg-slate-800 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60"
      >
        {isSubmitting ? "Logging in..." : "Log in"}
      </button>

      <p className="mt-4 text-center text-sm text-slate-600">
        New here?{" "}
        <Link to="/signup" className="font-semibold text-slate-800 underline">
          Sign up
        </Link>
      </p>
    </form>
  )
}

export default Login
