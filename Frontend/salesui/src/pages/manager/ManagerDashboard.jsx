import { useState, useEffect } from 'react'
import { Users, Package, ShoppingCart, TrendingUp } from 'lucide-react'
import { userService } from '../../services/user.service'
import { productService } from '../../services/product.service'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import AddSalespersonForm from '../../components/forms/AddSalespersonForm'
import CreateProductForm from '../../components/forms/CreateProductForm'
import TeamPerformance from '../../components/manager/TeamPerformance'

const ManagerDashboard = () => {
  const [stats, setStats] = useState({
    salespersons: 0,
    products: 0,
    orders: 0,
    revenue: 0
  })
  const [loading, setLoading] = useState(true)
  const [showAddSalespersonModal, setShowAddSalespersonModal] = useState(false)
  const [showCreateProductModal, setShowCreateProductModal] = useState(false)
  const [showTeamPerformanceModal, setShowTeamPerformanceModal] = useState(false)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      // Fetch salespersons
      const salespersonsResponse = await userService.getMySalespersons()
      
      // Fetch products
      const productsResponse = await productService.getAllProducts()
      
      setStats({
        salespersons: salespersonsResponse.count || 0,
        products: productsResponse.data?.length || 0,
        orders: 0, // Will be implemented when order service is ready
        revenue: 0 // Will be calculated from orders
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSalespersonSuccess = () => {
    setShowAddSalespersonModal(false)
    fetchStats() // Refresh stats
  }

  const handleProductSuccess = () => {
    setShowCreateProductModal(false)
    fetchStats() // Refresh stats
  }

  if (loading) {
    return <Loader text="Loading dashboard..." />
  }

  const statCards = [
    {
      title: 'Team Members',
      value: stats.salespersons,
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Products',
      value: stats.products,
      icon: Package,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Orders',
      value: stats.orders,
      icon: ShoppingCart,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Revenue',
      value: `$${stats.revenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your team.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="card-content">
            <div className="space-y-3">
              <button 
                className="btn-primary w-full"
                onClick={() => setShowAddSalespersonModal(true)}
              >
                Add New Salesperson
              </button>
              <button 
                className="btn-secondary w-full"
                onClick={() => setShowCreateProductModal(true)}
              >
                Create Product
              </button>
              <button 
                className="btn-secondary w-full"
                onClick={() => setShowTeamPerformanceModal(true)}
              >
                View Team Performance
              </button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
          </div>
          <div className="card-content">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">New salesperson joined the team</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Product inventory updated</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Order pending approval</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <Modal
        isOpen={showAddSalespersonModal}
        onClose={() => setShowAddSalespersonModal(false)}
        title="Add New Salesperson"
        size="md"
      >
        <AddSalespersonForm
          onSuccess={handleSalespersonSuccess}
          onCancel={() => setShowAddSalespersonModal(false)}
        />
      </Modal>

      <Modal
        isOpen={showCreateProductModal}
        onClose={() => setShowCreateProductModal(false)}
        title="Create New Product"
        size="md"
      >
        <CreateProductForm
          onSuccess={handleProductSuccess}
          onCancel={() => setShowCreateProductModal(false)}
        />
      </Modal>

      <Modal
        isOpen={showTeamPerformanceModal}
        onClose={() => setShowTeamPerformanceModal(false)}
        title="Team Performance"
        size="lg"
      >
        <TeamPerformance />
      </Modal>
    </div>
  )
}

export default ManagerDashboard