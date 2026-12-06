import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import api from "../api"
import { formatDueDate, getStatusStyle } from "../utils/tasks"

const BackLink = () => (
  <Link to="/tasks" className="text-sm font-medium text-slate-600 hover:text-slate-900">
    &larr; Back to tasks
  </Link>
)

const formatSize = (bytes) => {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

const TaskDetails = () => {
  const { id } = useParams() // the :id part of /tasks/:id
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [uploading, setUploading] = useState(false)
  const [attachmentError, setAttachmentError] = useState("")

  useEffect(() => {
    api.get(`/api/tasks/${id}`)
      .then((res) => setTask(res.data))
      .catch((err) => {
        setTask(null)
        setError(
          err.response?.status === 404
            ? "Task not found."
            : "Could not load this task. Is the API running?"
        )
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleFileChange = (e) => {
    const input = e.target
    const file = input.files[0]
    if (!file) return

    // files are sent as multipart/form-data, not JSON
    const formData = new FormData()
    formData.append("file", file) // "file" must match upload.single("file") in the backend

    setUploading(true)
    setAttachmentError("")

    api.post(`/api/tasks/${id}/attachments`, formData)
      .then((res) => setTask(res.data)) // the API returns the updated task
      .catch((err) => setAttachmentError(err.response?.data?.message || "Upload failed. Please try again."))
      .finally(() => {
        setUploading(false)
        input.value = "" // lets the user pick the same file again
      })
  }

  const handleRemove = (attachment) => {
    if (!window.confirm(`Remove "${attachment.fileName}"?`)) return

    setAttachmentError("")

    api.delete(`/api/tasks/${id}/attachments/${attachment._id}`)
      .then((res) => setTask(res.data))
      .catch((err) => setAttachmentError(err.response?.data?.message || "Could not remove the file."))
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Loading task...</p>
  }

  if (error || !task) {
    return (
      <div>
        <BackLink />
        <p className="mt-6 text-sm text-red-600">{error || "Task not found."}</p>
      </div>
    )
  }

  const status = getStatusStyle(task.status)
  const attachments = task.attachments ?? []

  return (
    <div className="max-w-3xl">
      <BackLink />

      <div className="mt-4 rounded-md border border-slate-400 bg-white p-6">
        <h1 className="text-2xl font-bold break-words text-slate-900">{task.title}</h1>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-medium text-white ${status.className}`}>
            {status.label}
          </span>
          <span className="rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-white">
            {task.owner}
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-medium text-slate-500">Status</dt>
            <dd className="mt-1 text-slate-900">{task.status}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Owner</dt>
            <dd className="mt-1 text-slate-900">{task.owner}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Due date</dt>
            <dd className="mt-1 text-slate-900">{formatDueDate(task.dueDate)}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <h2 className="text-sm font-medium text-slate-500">Description</h2>
          <p className="mt-2 text-sm whitespace-pre-wrap break-words text-slate-800">
            {task.description || "No description."}
          </p>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-medium text-slate-500">
              Attachments{attachments.length > 0 && ` (${attachments.length})`}
            </h2>

            {/* the real file input is hidden; the label acts as the button */}
            <label
              className={`rounded-md border border-slate-400 px-4 py-1.5 text-sm font-medium focus-within:border-slate-700 ${
                uploading ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-slate-50"
              }`}
            >
              {uploading ? "Uploading..." : "+ Add file"}
              <input
                type="file"
                accept="image/png,image/jpeg,application/pdf"
                onChange={handleFileChange}
                disabled={uploading}
                className="sr-only"
              />
            </label>
          </div>

          <p className="mt-1 text-xs text-slate-500">PNG, JPG or PDF, up to 5 MB.</p>

          {attachmentError && <p className="mt-3 text-sm text-red-600">{attachmentError}</p>}

          {attachments.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No attachments yet.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {attachments.map((file) => (
                <li key={file._id} className="flex items-center gap-3 rounded-md border border-slate-300 p-2">
                  {file.fileType?.startsWith("image/") ? (
                    <img src={file.url} alt="" className="h-12 w-12 shrink-0 rounded object-cover" />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-slate-100 text-xs font-semibold text-slate-600">
                      PDF
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate text-sm font-medium text-blue-800 underline"
                    >
                      {file.fileName}
                    </a>
                    <p className="text-xs text-slate-500">
                      {formatSize(file.size)} · {new Date(file.uploadedAt).toLocaleDateString("en-GB")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemove(file)}
                    className="shrink-0 px-2 text-xs font-medium text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default TaskDetails
