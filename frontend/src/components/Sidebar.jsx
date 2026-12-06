import { NavLink } from "react-router-dom"

const links = [
  { to: "/tasks", label: "Tasks" },
  { to: "/analytics", label: "Analytics" },
  { to: "/settings", label: "Settings" },
  { to: "/admin", label: "Admin" },
]

const Sidebar = () => {
  return (
    <aside className="w-56 shrink-0 border-r border-slate-300 bg-slate-100 p-4">
      <nav className="flex flex-col gap-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-md border px-4 py-2.5 text-center text-sm font-semibold transition-colors ${
                isActive
                  ? "border-slate-800 bg-slate-800 text-white"
                  : "border-slate-400 bg-white text-slate-800 hover:bg-slate-50"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
