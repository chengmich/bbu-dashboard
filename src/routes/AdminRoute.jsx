import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function AdminRoute() {
  const { isPlatformAdmin, user } = useAuth()
  const roles = user?.roles || (user?.role ? [user.role] : [])
  return (isPlatformAdmin || roles.map((role) => String(role?.name || role).toLowerCase()).includes('admin'))
    ? <Outlet />
    : <Navigate to="/forbidden" replace />
}

