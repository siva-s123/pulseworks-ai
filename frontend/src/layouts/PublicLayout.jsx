import { Outlet } from "react-router-dom"

// Layout for pages that do not need login (Login, Signup)
const PublicLayout = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 text-slate-800">
      <div className="w-full max-w-sm rounded-md border border-slate-300 bg-white px-10 py-8 text-center">
        <h1 className="text-xl font-bold">PulseWorks</h1>

        {/* the matched child route (Login, Signup) renders here */}
        <Outlet />
      </div>
    </div>
  )
}

export default PublicLayout
