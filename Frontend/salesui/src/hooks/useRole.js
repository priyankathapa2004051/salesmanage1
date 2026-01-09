import { useSelector } from 'react-redux'

export const useRole = () => {
  const { user } = useSelector((state) => state.auth)
  
  // Handle both uppercase and lowercase roles
  const role = user?.role?.toLowerCase()
  
  const isManager = role === 'manager'
  const isSalesperson = role === 'salesperson'  
  const isCustomer = role === 'customer'
  
  const hasRole = (requiredRole) => {
    return role === requiredRole.toLowerCase()
  }
  
  const hasAnyRole = (roles) => {
    return roles.some(r => role === r.toLowerCase())
  }

  return {
    role,
    isManager,
    isSalesperson,
    isCustomer,
    hasRole,
    hasAnyRole
  }
}