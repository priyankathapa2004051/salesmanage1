import { useState, useEffect } from 'react'
import { Users, Plus, Search, Filter, MoreVertical, UserCheck, UserX, Edit } from 'lucide-react'
import { userService } from '../../services/user.service'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import AddSalespersonForm from '../../components/forms/AddSalespersonForm'
import toast from 'react-hot-toast'

const TeamManagement = () => {
  const [salespersons, setSalespersons] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all') // all, active, inactive
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)
  const [showActionMenu, setShowActionMenu] = useState(null)

  useEffect(() => {
    fetchTeamMembers()
  }, [])

  const fetchTeamMembers = async () => {
    try {
      setLoading(true)
      const response = await userService.getMySalespersons()
      setSalespersons(response.data || [])
    } catch (error) {
      console.error('Error fetching team members:', error)
      toast.error('Failed to load team members')
    } finally {
      setLoading(false)
    }
  }

  const handleAddSuccess = () => {
    setShowAddModal(false)
    fetchTeamMembers()
    toast.success('Salesperson added successfully!')
  }

  const handleDisableSalesperson = async (salespersonId) => {
    try {
      await userService.disableSalesperson(salespersonId)
      fetchTeamMembers()
      toast.success('Salesperson disabled successfully')
    } catch (error) {
      toast.error('Failed to disable salesperson')
    }
    setShowActionMenu(null)
  }

  // Filter salespersons based on search and status
  const filteredSalespersons = salespersons.filter(person => {
    const matchesSearch = person.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.email?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && person.isActive !== false) ||
                         (filterStatus === 'inactive' && person.isActive === false)
    
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return <Loader text="Loading team members..." />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Team Management</h1>
            <p className="text-gray-600 mt-2">Manage your sales team members</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Salesperson</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Total Members</p>
                <p className="text-2xl font-bold text-gray-900">{salespersons.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <UserCheck className="h-8 w-8 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Active Members</p>
                <p className="text-2xl font-bold text-gray-900">
                  {salespersons.filter(sp => sp.isActive !== false).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <UserX className="h-8 w-8 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Inactive Members</p>
                <p className="text-2xl font-bold text-gray-900">
                  {salespersons.filter(sp => sp.isActive === false).length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card mb-6">
        <div className="card-content">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active Only</option>
                <option value="inactive">Inactive Only</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members List */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold">Team Members ({filteredSalespersons.length})</h3>
        </div>
        
        {filteredSalespersons.length === 0 ? (
          <div className="card-content">
            <div className="text-center py-8">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                {searchTerm || filterStatus !== 'all' ? 'No matching members' : 'No team members'}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filter criteria.'
                  : 'Get started by adding your first salesperson to the team.'
                }
              </p>
              {!searchTerm && filterStatus === 'all' && (
                <button
                  onClick={() => setShowAddModal(true)}
                  className="mt-4 btn-primary"
                >
                  Add First Salesperson
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredSalespersons.map((salesperson, index) => (
              <div key={salesperson._id || index} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center">
                        <span className="text-lg font-medium text-white">
                          {salesperson.name?.charAt(0)?.toUpperCase() || 'S'}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-medium text-gray-900">
                        {salesperson.name || 'Unknown'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {salesperson.email || 'No email'}
                      </div>
                      {salesperson.phone && (
                        <div className="text-sm text-gray-500">
                          {salesperson.phone}
                        </div>
                      )}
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
                    
                    <div className={`px-3 py-1 text-sm font-medium rounded-full ${
                      salesperson.isActive !== false 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {salesperson.isActive !== false ? 'Active' : 'Inactive'}
                    </div>

                    <div className="relative">
                      <button
                        onClick={() => setShowActionMenu(showActionMenu === salesperson._id ? null : salesperson._id)}
                        className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
                      >
                        <MoreVertical className="h-5 w-5" />
                      </button>
                      
                      {showActionMenu === salesperson._id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                          <div className="py-1">
                            <button
                              onClick={() => {
                                setSelectedMember(salesperson)
                                setShowActionMenu(null)
                              }}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              View Details
                            </button>
                            {salesperson.isActive !== false && (
                              <button
                                onClick={() => handleDisableSalesperson(salesperson._id)}
                                className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                              >
                                <UserX className="h-4 w-4 mr-2" />
                                Disable
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Salesperson Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Salesperson"
        size="md"
      >
        <AddSalespersonForm
          onSuccess={handleAddSuccess}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>

      {/* Member Details Modal */}
      {selectedMember && (
        <Modal
          isOpen={!!selectedMember}
          onClose={() => setSelectedMember(null)}
          title="Salesperson Details"
          size="md"
        >
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-xl font-medium text-white">
                  {selectedMember.name?.charAt(0)?.toUpperCase() || 'S'}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">{selectedMember.name}</h3>
                <p className="text-sm text-gray-500">{selectedMember.email}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <p className="mt-1 text-sm text-gray-900">{selectedMember.phone || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <p className={`mt-1 text-sm font-medium ${
                  selectedMember.isActive !== false ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedMember.isActive !== false ? 'Active' : 'Inactive'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Joined Date</label>
                <p className="mt-1 text-sm text-gray-900">
                  {selectedMember.createdAt 
                    ? new Date(selectedMember.createdAt).toLocaleDateString()
                    : 'Unknown'
                  }
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Role</label>
                <p className="mt-1 text-sm text-gray-900">{selectedMember.role || 'Salesperson'}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Performance Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Total Sales:</span>
                  <span className="ml-2 font-medium">$0</span>
                </div>
                <div>
                  <span className="text-gray-500">Orders:</span>
                  <span className="ml-2 font-medium">0</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Performance data will be available once order tracking is implemented.
              </p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default TeamManagement