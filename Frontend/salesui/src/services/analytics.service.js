import api from './api'

export const analyticsService = {
  // Get analytics data
  getAnalytics: async (days = 30) => {
    const response = await api.get(`/analytics?days=${days}`)
    return response.data
  },

  // Get stock analytics
  getStockAnalytics: async () => {
    const response = await api.get('/analytics/stock')
    return response.data
  }
}