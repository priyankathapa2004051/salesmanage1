import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useRole } from '../../hooks/useRole'
import Loader from './Loader'

const ProtectedRoute = ({ children, requiredRole = null, requiredRoles = [] }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.auth)
  const { hasRole, hasAnyRole } = useRole()
  const location = useLocation()

  // Show loader while checking authentication
  if (loading) {
    return <Loader />
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check single role requirement
  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/unauthorized" replace />
  }

  // Check multiple roles requirement
  if (requiredRoles.length > 0 && !hasAnyRole(requiredRoles)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export default ProtectedRoute