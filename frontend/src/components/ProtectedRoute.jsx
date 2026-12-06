import { Navigate, Outlet, useLocation } from "react-router-dom"

// TODO: replace with the real auth check (token / session) once login is built

const ProtectedRoute = () => {
  const location = useLocation()
  const isAuthenticated = localStorage.getItem('token')

  if (!isAuthenticated) {
    // remember where the user was going, so login can send them back
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default ProtectedRoute
