import api from './api'

export const userService = {
  // Create salesperson (Manager only)
  createSalesperson: async (userData) => {
    const response = await api.post('/users/salesperson', userData)
    return response.data
  },

  // Get my salespersons (Manager only)
  getMySalespersons: async () => {
    const response = await api.get('/users/salespersons')
    return response.data
  },

  // Disable salesperson (Manager only)
  disableSalesperson: async (salespersonId) => {
    const response = await api.patch(`/users/salesperson/${salespersonId}/disable`)
    return response.data
  },

  // Get user by ID
  getUserById: async (userId) => {
    const response = await api.get(`/users/${userId}`)
    return response.data
  }
}