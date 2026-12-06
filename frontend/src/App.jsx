import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute"
import AppLayout from "./layouts/AppLayout"
import PublicLayout from "./layouts/PublicLayout"
import ComingSoon from "./pages/ComingSoon"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import TaskDetails from "./pages/TaskDetails"
import Tasks from "./pages/Tasks"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* PublicLayout = centered card + <Outlet />, no login needed */}
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* everything below needs the user to be logged in */}
        <Route element={<ProtectedRoute />}>
          {/* AppLayout = Navbar + Sidebar + <Outlet /> */}
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/tasks" replace />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/tasks/:id" element={<TaskDetails />} />
            <Route path="/analytics" element={<ComingSoon title="Analytics" />} />
            <Route path="/settings" element={<ComingSoon title="Settings" />} />
            <Route path="/admin" element={<ComingSoon title="Admin" />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/tasks" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
