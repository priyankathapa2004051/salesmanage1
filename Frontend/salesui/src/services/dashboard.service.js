import api from './api'

export const dashboardService = {
  // Get manager dashboard stats
  getManagerStats: async () => {
    const response = await api.get('/dashboard/manager')
    return response.data
  },

  // Get salesperson dashboard stats
  getSalespersonStats: async () => {
    const response = await api.get('/dashboard/salesperson')
    return response.data
  },

  // Get customer dashboard stats
  getCustomerStats: async () => {
    const response = await api.get('/dashboard/customer')
    return response.data
  },

  // Get analytics data
  getAnalytics: async (period = '30d') => {
    const response = await api.get(`/dashboard/analytics?period=${period}`)
    return response.data
  }
}