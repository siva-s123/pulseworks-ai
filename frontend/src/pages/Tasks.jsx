import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import api from "../api"
import { formatDueDate, getStatusStyle } from "../utils/tasks"

// `status` values match the enum in the backend Task model
const filters = [
  { label: "All", status: null },
  { label: "To do", status: "To do" },
  { label: "Doing", status: "In progress" },
  { label: "Done", status: "Done" },
]

const TaskCard = ({ task }) => {
  const status = getStatusStyle(task.status)

  return (
    // clicking the card opens the task details page
    <Link
      to={`/tasks/${task._id}`}
      className="block rounded-md border border-slate-400 bg-white p-4 transition-colors hover:border-slate-700 hover:bg-slate-50"
    >
      <h3 className="truncate font-semibold text-slate-900">{task.title}</h3>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-medium text-white ${status.className}`}>
          {status.label}
        </span>
        <span className="rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-white">
          {task.owner}
        </span>
      </div>

      <p className="mt-4 text-xs text-slate-500">{formatDueDate(task.dueDate)}</p>
    </Link>
  )
}

const Tasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")

  useEffect(() => {
// import api from "../api"
    api.get("/api/tasks")
      .then((res) => setTasks(res.data))
      .catch(() => setError("Could not load tasks. Is the API running?"))
      .finally(() => setLoading(false))
  }, [])

  const activeStatus = filters.find((filter) => filter.label === activeFilter).status
  const visibleTasks = activeStatus
    ? tasks.filter((task) => task.status === activeStatus)
    : tasks

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Tasks</h1>

        <button
          type="button"
          className="rounded-md bg-slate-800 px-8 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
        >
          + New Task
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter.label}
            type="button"
            onClick={() => setActiveFilter(filter.label)}
            className={`min-w-24 rounded-full border border-slate-400 px-5 py-1.5 text-sm transition-colors ${
              activeFilter === filter.label
                ? "bg-slate-200 font-medium text-slate-900"
                : "bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading && <p className="mt-8 text-sm text-slate-500">Loading tasks...</p>}
      {error && <p className="mt-8 text-sm text-red-600">{error}</p>}
      {!loading && !error && visibleTasks.length === 0 && (
        <p className="mt-8 text-sm text-slate-500">No tasks here yet.</p>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleTasks.map((task) => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  )
}

export default Tasks
