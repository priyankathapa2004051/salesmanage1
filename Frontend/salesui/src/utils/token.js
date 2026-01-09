export const tokenUtils = {
  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem('token')
  },

  // Set token in localStorage
  setToken: (token) => {
    localStorage.setItem('token', token)
  },

  // Remove token from localStorage
  removeToken: () => {
    localStorage.removeItem('token')
  },

  // Check if token exists
  hasToken: () => {
    return !!localStorage.getItem('token')
  },

  // Decode JWT token (basic decode, not verification)
  decodeToken: (token) => {
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      )
      return JSON.parse(jsonPayload)
    } catch (error) {
      return null
    }
  },

  // Check if token is expired
  isTokenExpired: (token) => {
    const decoded = tokenUtils.decodeToken(token)
    if (!decoded || !decoded.exp) return true
    
    const currentTime = Date.now() / 1000
    return decoded.exp < currentTime
  },

  // Get user info from token
  getUserFromToken: (token) => {
    const decoded = tokenUtils.decodeToken(token)
    return decoded ? { id: decoded.id, role: decoded.role } : null
  }
}