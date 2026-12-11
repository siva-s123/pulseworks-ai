import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import { signupSchema } from "../schemas/auth"

const inputClass = "mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm font-normal focus:border-slate-700 focus:outline-none"
const errorClass = "mt-1 block text-xs font-normal text-red-600"

const Signup = () => {
  const {
    register,       // connects an input to the form
    handleSubmit,   // validates first, then calls our onSubmit with the values
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema), // zod checks the values against the schema
    defaultValues: { name: "", email: "", password: "" },
  })
  const navigate = useNavigate()

  // runs only when the values pass signupSchema
  // `data` is { name, email, password }
  const onSubmit = async (data) => {
    try {
      let singUpUrl = import.meta.env.VITE_API_URL +"/api/auth/signup";
      await axios.post(singUpUrl, data)
      alert("Signup successful. Redirecting you to login page")
      navigate("/login")
    } catch (err) {
      // "root" = an error for the whole form, not one field
      setError("root", {
        message: err.response?.data?.message || "Signup failed. Please try again.",
      })
    }
  }

  return (
    // noValidate: let react-hook-form show the errors instead of the browser
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 text-left">
      <h2 className="text-center text-sm text-slate-500">Create your account</h2>

      <label className="mt-4 block text-sm font-medium">
        Name
        <input
          autoComplete="name"
          className={inputClass}
          {...register("name")}
        />
        {errors.name && <span className={errorClass}>{errors.name.message}</span>}
      </label>

      <label className="mt-3 block text-sm font-medium">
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
          autoComplete="new-password"
          className={inputClass}
          {...register("password")}
        />
        {errors.password
          ? <span className={errorClass}>{errors.password.message}</span>
          : <span className="mt-1 block text-xs font-normal text-slate-500">At least 8 characters</span>}
      </label>

      {errors.root && <p className="mt-3 text-sm text-red-600">{errors.root.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 w-full rounded-md bg-slate-800 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60"
      >
        {isSubmitting ? "Creating account..." : "Sign up"}
      </button>

      <p className="mt-4 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-slate-800 underline">
          Log in
        </Link>
      </p>
    </form>
  )
}

export default Signup
