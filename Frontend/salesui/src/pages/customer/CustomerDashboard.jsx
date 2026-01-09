import { useState, useEffect } from 'react'
import { ShoppingCart, Package, Clock, CheckCircle, Eye, User, Search } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useRole } from '../../hooks/useRole'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Loader from '../../components/common/Loader'

const CustomerDashboard = () => {
  const { user } = useAuth()
  const { role, isCustomer } = useRole()
  const navigate = useNavigate()
  const { isAuthenticated } = useSelector((state) => state.auth)
  
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalSpent: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCustomerData()
  }, [])

  const fetchCustomerData = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API calls when order system is implemented
      // For now, show zero values since no real data exists yet
      setStats({
        totalOrders: 0,
        pendingOrders: 0,
        completedOrders: 0,
        totalSpent: 0
      })
    } catch (error) {
      console.error('Error fetching customer data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBrowseProducts = () => {
    navigate('/customer/products')
  }

  const handleViewOrders = () => {
    navigate('/customer/my-orders')
  }

  const handleUpdateProfile = () => {
    navigate('/customer/profile')
  }

  if (loading) {
    return <Loader text="Loading dashboard..." />
  }

  const statCards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: 'bg-blue-500'
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      color: 'bg-yellow-500'
    },
    {
      title: 'Completed Orders',
      value: stats.completedOrders,
      icon: CheckCircle,
      color: 'bg-green-500'
    },
    {
      title: 'Total Spent',
      value: `$${stats.totalSpent.toLocaleString()}`,
      icon: Package,
      color: 'bg-purple-500'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600 mt-2">Here's an overview of your orders and account activity.</p>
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

      {/* Quick Actions and Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="card-content">
            <div className="space-y-3">
              <button 
                className="btn-primary w-full flex items-center justify-center space-x-2"
                onClick={handleBrowseProducts}
              >
                <Search className="h-4 w-4" />
                <span>Browse Products</span>
              </button>
              <button 
                className="btn-secondary w-full flex items-center justify-center space-x-2"
                onClick={handleViewOrders}
              >
                <Eye className="h-4 w-4" />
                <span>View My Orders</span>
              </button>
              <button 
                className="btn-secondary w-full flex items-center justify-center space-x-2"
                onClick={handleUpdateProfile}
              >
                <User className="h-4 w-4" />
                <span>Update Profile</span>
              </button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Recent Orders</h3>
          </div>
          <div className="card-content">
            <div className="text-center py-6">
              <ShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No orders yet</h3>
              <p className="mt-1 text-sm text-gray-500">
                Start shopping by browsing our product catalog.
              </p>
              <button
                onClick={handleBrowseProducts}
                className="mt-4 btn-primary"
              >
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerDashboard