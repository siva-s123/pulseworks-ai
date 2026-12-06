import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-6 border-b border-slate-300 bg-slate-100 px-6">
      <Link to="/tasks" className="w-44 shrink-0 text-lg font-bold text-slate-800">
        PulseWorks
      </Link>

      <input
        type="search"
        placeholder="Search"
        aria-label="Search"
        className="h-10 w-full max-w-sm rounded-md border border-slate-400 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-700 focus:outline-none"
      />

      <div className="flex shrink-0 items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-400 bg-white text-slate-600 hover:bg-slate-50"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0" />
          </svg>
        </button>

        {/* profile avatar placeholder */}
        <div aria-label="Profile" className="h-10 w-10 rounded-full bg-slate-400" />
      </div>
    </header>
  )
}

export default Navbar
