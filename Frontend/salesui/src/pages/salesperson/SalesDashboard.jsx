import { useState, useEffect } from 'react'
import { Target, Users, ShoppingCart, TrendingUp, Plus, Eye, UserPlus } from 'lucide-react'
import Loader from '../../components/common/Loader'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useRole } from '../../hooks/useRole'

const SalesDashboard = () => {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useSelector((state) => state.auth)
  const { role, isSalesperson } = useRole()
  
  const [stats, setStats] = useState({
    leads: 0,
    orders: 0,
    revenue: 0,
    target: 10000
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API calls when order system is implemented
      // For now, show zero values since no real data exists yet
      setStats({
        leads: 0,
        orders: 0,
        revenue: 0,
        target: 10000
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateOrder = () => {
    navigate('/salesperson/create-order')
  }

  const handleViewOrders = () => {
    navigate('/salesperson/my-orders')
  }

  const handleManageLeads = () => {
    navigate('/salesperson/leads')
  }

  if (loading) {
    return <Loader text="Loading dashboard..." />
  }

  if (loading) {
    return <Loader text="Loading dashboard..." />
  }

  const statCards = [
    {
      title: 'Active Leads',
      value: stats.leads,
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Orders This Month',
      value: stats.orders,
      icon: ShoppingCart,
      color: 'bg-green-500'
    },
    {
      title: 'Revenue Generated',
      value: `$${stats.revenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      title: 'Target Progress',
      value: `${Math.round((stats.revenue / stats.target) * 100)}%`,
      icon: Target,
      color: 'bg-orange-500'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Sales Dashboard</h1>
        <p className="text-gray-600 mt-2">Track your performance and manage your sales activities.</p>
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

      {/* Progress Bar */}
      <div className="card mb-8">
        <div className="card-header">
          <h3 className="text-lg font-semibold">Monthly Target Progress</h3>
        </div>
        <div className="card-content">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              ${stats.revenue.toLocaleString()} of ${stats.target.toLocaleString()}
            </span>
            <span className="text-sm font-medium text-gray-900">
              {Math.round((stats.revenue / stats.target) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((stats.revenue / stats.target) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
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
                className="btn-primary w-full flex items-center justify-center space-x-2"
                onClick={handleCreateOrder}
              >
                <Plus className="h-4 w-4" />
                <span>Create New Order</span>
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
                onClick={handleManageLeads}
              >
                <UserPlus className="h-4 w-4" />
                <span>Manage Leads</span>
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
                Start by creating your first order for a customer.
              </p>
              <button
                onClick={handleCreateOrder}
                className="mt-4 btn-primary"
              >
                Create First Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SalesDashboard