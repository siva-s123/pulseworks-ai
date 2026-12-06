import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"

const AppLayout = () => {
  return (
    <div className="flex h-screen flex-col bg-white text-slate-800">
      <Navbar />

      <div className="flex min-h-0 flex-1">
        <Sidebar />

        {/* the matched child route (Tasks, Analytics, ...) renders here */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
