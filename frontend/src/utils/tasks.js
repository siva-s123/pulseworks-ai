// `status` values match the enum in the backend Task model
export const statusStyles = {
  "To do": { label: "To do", className: "bg-slate-500" },
  "In progress": { label: "Doing", className: "bg-blue-800" },
  "Done": { label: "Done", className: "bg-green-700" },
}

export const getStatusStyle = (status) => {
  return statusStyles[status] ?? { label: status, className: "bg-slate-500" }
}

export const formatDueDate = (date) => {
  if (!date) return "No due date"

  const formatted = new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
  return `Due ${formatted.replace(" ", "-")}` // Due 05-Dec
}
