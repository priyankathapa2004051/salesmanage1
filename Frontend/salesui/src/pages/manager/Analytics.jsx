import { useState, useEffect } from 'react'
import { TrendingUp, BarChart3, PieChart, Calendar, Package, AlertTriangle, CheckCircle } from 'lucide-react'
import { analyticsService } from '../../services/analytics.service'
import Loader from '../../components/common/Loader'
import toast from 'react-hot-toast'

const Analytics = () => {
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState('30') // days
  const [analyticsData, setAnalyticsData] = useState(null)
  const [stockData, setStockData] = useState(null)

  useEffect(() => {
    fetchAnalyticsData()
  }, [dateRange])

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true)
      const [analytics, stock] = await Promise.all([
        analyticsService.getAnalytics(dateRange),
        analyticsService.getStockAnalytics()
      ])
      
      if (analytics.success) {
        setAnalyticsData(analytics.data)
      }
      
      if (stock.success) {
        setStockData(stock.data)
      }
    } catch (error) {
      console.error('Error fetching analytics:', error)
      toast.error('Failed to load analytics data')
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatPercentage = (value) => {
    const sign = value > 0 ? '+' : ''
    return `${sign}${value.toFixed(1)}%`
  }

  const getChangeColor = (change) => {
    if (change > 0) return 'text-green-600'
    if (change < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  if (loading) {
    return <Loader text="Loading analytics..." />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
            <p className="text-gray-600 mt-2">Track your sales performance and team metrics</p>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-gray-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 3 months</option>
              <option value="365">Last year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">
                  {analyticsData ? formatCurrency(analyticsData.metrics.totalRevenue.value) : '$0'}
                </p>
                <p className={`text-xs ${analyticsData ? getChangeColor(analyticsData.metrics.totalRevenue.change) : 'text-gray-600'}`}>
                  {analyticsData ? formatPercentage(analyticsData.metrics.totalRevenue.change) : '+0%'} from last period
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Orders</p>
                <p className="text-2xl font-bold text-gray-900">
                  {analyticsData ? analyticsData.metrics.totalOrders.value : '0'}
                </p>
                <p className={`text-xs ${analyticsData ? getChangeColor(analyticsData.metrics.totalOrders.change) : 'text-gray-600'}`}>
                  {analyticsData ? formatPercentage(analyticsData.metrics.totalOrders.change) : '+0%'} from last period
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <PieChart className="h-8 w-8 text-purple-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  {analyticsData ? formatCurrency(analyticsData.metrics.avgOrderValue.value) : '$0'}
                </p>
                <p className={`text-xs ${analyticsData ? getChangeColor(analyticsData.metrics.avgOrderValue.change) : 'text-gray-600'}`}>
                  {analyticsData ? formatPercentage(analyticsData.metrics.avgOrderValue.change) : '+0%'} from last period
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">%</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                <p className="text-2xl font-bold text-gray-900">
                  {analyticsData ? `${analyticsData.metrics.conversionRate.value.toFixed(1)}%` : '0%'}
                </p>
                <p className={`text-xs ${analyticsData ? getChangeColor(analyticsData.metrics.conversionRate.change) : 'text-gray-600'}`}>
                  {analyticsData ? formatPercentage(analyticsData.metrics.conversionRate.change) : '+0%'} from last period
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Analytics */}
      {stockData && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="card-content">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Total Products</p>
                  <p className="text-2xl font-bold text-gray-900">{stockData.summary.totalProducts}</p>
                  <p className="text-xs text-blue-600">Active products</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Low Stock</p>
                  <p className="text-2xl font-bold text-gray-900">{stockData.summary.lowStockProducts}</p>
                  <p className="text-xs text-yellow-600">≤ 5 items remaining</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                  <p className="text-2xl font-bold text-gray-900">{stockData.summary.outOfStockProducts}</p>
                  <p className="text-xs text-red-600">Need restocking</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">$</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Stock Value</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(stockData.summary.totalStockValue)}</p>
                  <p className="text-xs text-green-600">Total inventory value</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Top Products */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Top Products by Revenue</h3>
          </div>
          <div className="card-content">
            {analyticsData && analyticsData.topProducts.length > 0 ? (
              <div className="space-y-4">
                {analyticsData.topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="ml-3">
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.quantity} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{formatCurrency(product.revenue)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <PieChart className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">No product sales data yet</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Team Performance */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Team Performance</h3>
          </div>
          <div className="card-content">
            {analyticsData && analyticsData.teamPerformance.length > 0 ? (
              <div className="space-y-4">
                {analyticsData.teamPerformance.map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="ml-3">
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-600">
                          {member.orders} orders • {member.approvedOrders} approved
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{formatCurrency(member.revenue)}</p>
                      <p className="text-xs text-gray-500">
                        {member.orders > 0 ? ((member.approvedOrders / member.orders) * 100).toFixed(1) : 0}% approval rate
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <TrendingUp className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">No team performance data yet</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Status & Stock Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Order Status Distribution */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Order Status Distribution</h3>
          </div>
          <div className="card-content">
            {analyticsData && analyticsData.statusDistribution ? (
              <div className="space-y-3">
                {Object.entries(analyticsData.statusDistribution).map(([status, count]) => (
                  count > 0 && (
                    <div key={status} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${
                          status === 'PENDING' ? 'bg-yellow-500' :
                          status === 'APPROVED' ? 'bg-green-500' :
                          status === 'REJECTED' ? 'bg-red-500' :
                          status === 'PROCESSING' ? 'bg-blue-500' :
                          status === 'SHIPPED' ? 'bg-purple-500' :
                          status === 'DELIVERED' ? 'bg-indigo-500' :
                          'bg-gray-500'
                        }`}></div>
                        <span className="text-sm font-medium text-gray-700">{status}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{count}</span>
                    </div>
                  )
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">No order data available</p>
              </div>
            )}
          </div>
        </div>

        {/* Stock Status */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Stock Status Overview</h3>
          </div>
          <div className="card-content">
            {stockData ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-sm font-medium text-gray-700">In Stock</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">{stockData.stockStatus.inStock.length}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3" />
                    <span className="text-sm font-medium text-gray-700">Low Stock</span>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">{stockData.stockStatus.lowStock.length}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Out of Stock</span>
                  </div>
                  <span className="text-sm font-bold text-red-600">{stockData.stockStatus.outOfStock.length}</span>
                </div>

                {stockData.stockStatus.outOfStock.length > 0 && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="text-sm font-medium text-red-800 mb-2">Products Need Restocking:</h4>
                    <div className="space-y-1">
                      {stockData.stockStatus.outOfStock.slice(0, 3).map((product, index) => (
                        <p key={index} className="text-xs text-red-700">• {product.name}</p>
                      ))}
                      {stockData.stockStatus.outOfStock.length > 3 && (
                        <p className="text-xs text-red-600">
                          +{stockData.stockStatus.outOfStock.length - 3} more products
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <Package className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">No stock data available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Summary */}
      {analyticsData && (
        <div className="card mb-8">
          <div className="card-header">
            <h3 className="text-lg font-semibold">Summary for Last {analyticsData.period.days} Days</h3>
          </div>
          <div className="card-content">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-600">{analyticsData.metrics.totalOrders.value}</p>
                  <p className="text-sm text-blue-700">Total Orders</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(analyticsData.metrics.totalRevenue.value)}</p>
                  <p className="text-sm text-green-700">Revenue Generated</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-600">{analyticsData.teamPerformance.length}</p>
                  <p className="text-sm text-purple-700">Active Salespersons</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">{analyticsData.metrics.conversionRate.value.toFixed(1)}%</p>
                  <p className="text-sm text-orange-700">Approval Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Performance */}
      <div className="card mb-8">
        <div className="card-header">
          <h3 className="text-lg font-semibold">Team Performance</h3>
        </div>
        <div className="card-content">
          {analyticsData && analyticsData.teamPerformance.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Salesperson
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Orders
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Approved
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Revenue
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Approval Rate
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {analyticsData.teamPerformance.map((member, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {member.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">{member.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {member.orders}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {member.approvedOrders}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        {formatCurrency(member.revenue)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {member.orders > 0 ? ((member.approvedOrders / member.orders) * 100).toFixed(1) : 0}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <TrendingUp className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No performance data yet</h3>
              <p className="mt-1 text-sm text-gray-500">
                Team performance metrics will be available once your salespersons start making sales.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  )
}

export default Analytics