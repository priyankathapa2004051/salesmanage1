import api from './api'

export const productService = {
  // Get all products
  getAllProducts: async () => {
    const response = await api.get('/products')
    return response.data
  },

  // Get product by ID
  getProductById: async (productId) => {
    const response = await api.get(`/products/${productId}`)
    return response.data
  },

  // Create product (Manager only)
  createProduct: async (productData) => {
    const response = await api.post('/products', productData)
    return response.data
  },

  // Update product (Manager only)
  updateProduct: async (productId, productData) => {
    const response = await api.put(`/products/${productId}`, productData)
    return response.data
  },

  // Delete product (Manager only)
  deleteProduct: async (productId) => {
    const response = await api.delete(`/products/${productId}`)
    return response.data
  }
}