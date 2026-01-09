import { useState, useEffect } from 'react'
import { userService } from '../../services/user.service'
import { TrendingUp, Users, Award } from 'lucide-react'
import Loader from '../common/Loader'

const TeamPerformance = () => {
  const [salespersons, setSalespersons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const response = await userService.getMySalespersons()
        setSalespersons(response.data || [])
      } catch (error) {
        console.error('Error fetching team data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTeamData()
  }, [])

  if (loading) {
    return <Loader text="Loading team performance..." />
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-blue-600">Total Team Members</p>
              <p className="text-2xl font-bold text-blue-900">{salespersons.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-green-600">Active Members</p>
              <p className="text-2xl font-bold text-green-900">
                {salespersons.filter(sp => sp.isActive !== false).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center">
            <Award className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-purple-600">Top Performers</p>
              <p className="text-2xl font-bold text-purple-900">
                {Math.min(3, salespersons.length)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members List */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Team Members</h3>
        </div>
        
        {salespersons.length === 0 ? (
          <div className="px-6 py-8 text-center">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No team members</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by adding your first salesperson to the team.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {salespersons.map((salesperson, index) => (
              <div key={salesperson._id || index} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                        <span className="text-sm font-medium text-white">
                          {salesperson.name?.charAt(0)?.toUpperCase() || 'S'}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {salesperson.name || 'Unknown'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {salesperson.email || 'No email'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        Sales: $0
                      </div>
                      <div className="text-sm text-gray-500">
                        Orders: 0
                      </div>
                    </div>
                    <div className={`px-2 py-1 text-xs font-medium rounded-full ${
                      salesperson.isActive !== false 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {salesperson.isActive !== false ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Performance Note */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <TrendingUp className="h-5 w-5 text-yellow-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Performance Tracking Coming Soon
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                Detailed sales performance metrics, order tracking, and revenue analytics 
                will be available once the order management system is fully implemented.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamPerformance