import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginStart, loginSuccess, loginFailure, logout, loadUserFromStorage } from '../app/authSlice'
import { authService } from '../services/auth.service'
import toast from 'react-hot-toast'
import { useEffect } from 'react'

export const useAuth = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, token, isAuthenticated, loading, error } = useSelector((state) => state.auth)

  // Load user from localStorage on mount
  useEffect(() => {
    dispatch(loadUserFromStorage())
  }, [dispatch])

  const login = async (credentials) => {
    try {
      dispatch(loginStart())
      const response = await authService.login(credentials)
      
      if (response.success) {
        dispatch(loginSuccess({
          user: response.data,
          token: response.data.token
        }))
        toast.success('Login successful!')
        
        // Redirect based on role
        const role = response.data.role.toLowerCase()
        if (role === 'manager') {
          navigate('/manager/dashboard')
        } else if (role === 'salesperson') {
          navigate('/salesperson/dashboard')
        } else {
          navigate('/customer/dashboard')
        }
      }
    } catch (error) {
      dispatch(loginFailure(error.response?.data?.message || 'Login failed'))
    }
  }

  const register = async (userData) => {
    try {
      dispatch(loginStart())
      const response = await authService.register(userData)
      
      if (response.success) {
        dispatch(loginSuccess({
          user: response.data,
          token: response.data.token
        }))
        toast.success('Registration successful!')
        navigate('/customer/dashboard')
      }
    } catch (error) {
      dispatch(loginFailure(error.response?.data?.message || 'Registration failed'))
    }
  }

  const logoutUser = () => {
    dispatch(logout())
    toast.success('Logged out successfully!')
    navigate('/login')
  }

  return {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout: logoutUser
  }
}