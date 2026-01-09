import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useRole } from '../../hooks/useRole'
import { LogOut, User, Menu } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { role, isManager, isSalesperson, isCustomer } = useRole()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const getNavLinks = () => {
    if (isManager) {
      return [
        { to: '/manager/dashboard', label: 'Dashboard' },
        { to: '/manager/salespersons', label: 'Team' },
        { to: '/manager/products', label: 'Products' },
        { to: '/manager/orders', label: 'Orders' },
        { to: '/manager/analytics', label: 'Analytics' }
      ]
    } else if (isSalesperson) {
      return [
        { to: '/salesperson/dashboard', label: 'Dashboard' },
        { to: '/salesperson/leads', label: 'Leads' },
        { to: '/salesperson/create-order', label: 'Create Order' },
        { to: '/salesperson/my-orders', label: 'My Orders' }
      ]
    } else if (isCustomer) {
      return [
        { to: '/customer/dashboard', label: 'Dashboard' },
        { to: '/customer/my-orders', label: 'My Orders' },
        { to: '/customer/profile', label: 'Profile' }
      ]
    }
    return []
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-blue-600">SalesMS</h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {getNavLinks().map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <User className="h-5 w-5 text-gray-500" />
              <span className="text-sm text-gray-700">{user?.name}</span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {role}
              </span>
            </div>
            
            <button
              onClick={logout}
              className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span className="hidden md:inline">Logout</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              {getNavLinks().map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-3 py-2 border-t">
                <p className="text-sm text-gray-500">{user?.name} ({role})</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar