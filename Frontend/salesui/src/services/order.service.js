import api from './api'

export const orderService = {
  // Create order with multiple products (Salesperson)
  createOrderWithProducts: async (orderData) => {
    const response = await api.post('/orders/create-with-products', orderData)
    return response.data
  },

  // Get single order by ID
  getOrderById: async (orderId) => {
    const response = await api.get(`/orders/${orderId}`)
    return response.data
  },

  // Get my orders (Salesperson/Customer)
  getMyOrders: async () => {
    const response = await api.get('/orders/my')
    return response.data
  },

  // Get team orders (Manager)
  getTeamOrders: async () => {
    const response = await api.get('/orders/team')
    return response.data
  },

  // Approve order (Manager)
  approveOrder: async (orderId) => {
    const response = await api.patch(`/orders/${orderId}/approve`)
    return response.data
  },

  // Reject order (Manager)
  rejectOrder: async (orderId) => {
    const response = await api.patch(`/orders/${orderId}/reject`)
    return response.data
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    const response = await api.patch(`/orders/${orderId}/cancel`)
    return response.data
  }
}