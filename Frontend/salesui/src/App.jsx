import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from './hooks/useAuth'
import { useRole } from './hooks/useRole'

// Components
import Navbar from './components/common/Navbar'
import ProtectedRoute from './components/common/ProtectedRoute'
import LoginForm from './components/forms/LoginForm'
import Loader from './components/common/Loader'

// Pages (we'll create these next)
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ManagerDashboard from './pages/manager/ManagerDashboard'
import TeamManagement from './pages/manager/TeamManagement'
import ProductManagement from './pages/manager/ProductManagement'
import OrderManagement from './pages/manager/OrderManagement'
import Analytics from './pages/manager/Analytics'
import SalesDashboard from './pages/salesperson/SalesDashboard'
import LeadsManagement from './pages/salesperson/LeadsManagement'
import CreateOrder from './pages/salesperson/CreateOrder'
import MyOrders from './pages/salesperson/MyOrders'
import CustomerDashboard from './pages/customer/CustomerDashboard'
import ProductBrowse from './pages/customer/ProductBrowse'
import CustomerOrders from './pages/customer/CustomerOrders'
import CustomerProfile from './pages/customer/CustomerProfile'

function App() {
  const { isAuthenticated, loading } = useSelector((state) => state.auth)
  const { role } = useRole()

  if (loading) {
    return <Loader />
  }

  const getDefaultRoute = () => {
    if (!isAuthenticated) return '/login'
    
    switch (role) {
      case 'manager':
        return '/manager/dashboard'
      case 'salesperson':
        return '/salesperson/dashboard'
      case 'customer':
        return '/customer/dashboard'
      default:
        return '/login'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {isAuthenticated && <Navbar />}
      
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? <Navigate to={getDefaultRoute()} replace /> : <Login />
          } 
        />
        <Route 
          path="/register" 
          element={
            isAuthenticated ? <Navigate to={getDefaultRoute()} replace /> : <Register />
          } 
        />

        {/* Protected Routes - Manager */}
        <Route
          path="/manager/dashboard"
          element={
            <ProtectedRoute requiredRole="manager">
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/salespersons"
          element={
            <ProtectedRoute requiredRole="manager">
              <TeamManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/products"
          element={
            <ProtectedRoute requiredRole="manager">
              <ProductManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/orders"
          element={
            <ProtectedRoute requiredRole="manager">
              <OrderManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/analytics"
          element={
            <ProtectedRoute requiredRole="manager">
              <Analytics />
            </ProtectedRoute>
          }
        />

        {/* Protected Routes - Salesperson */}
        <Route
          path="/salesperson/dashboard"
          element={
            <ProtectedRoute requiredRole="salesperson">
              <SalesDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/salesperson/leads"
          element={
            <ProtectedRoute requiredRole="salesperson">
              <LeadsManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/salesperson/create-order"
          element={
            <ProtectedRoute requiredRole="salesperson">
              <CreateOrder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/salesperson/my-orders"
          element={
            <ProtectedRoute requiredRole="salesperson">
              <MyOrders />
            </ProtectedRoute>
          }
        />

        {/* Protected Routes - Customer */}
        <Route
          path="/customer/dashboard"
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/products"
          element={
            <ProtectedRoute requiredRole="customer">
              <ProductBrowse />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/my-orders"
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/profile"
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerProfile />
            </ProtectedRoute>
          }
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to={getDefaultRoute()} replace />} />
        
        {/* Unauthorized Route */}
        <Route 
          path="/unauthorized" 
          element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
                <p className="text-gray-600 mt-2">You don't have permission to access this page.</p>
              </div>
            </div>
          } 
        />

        {/* 404 Route */}
        <Route 
          path="*" 
          element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900">404 - Page Not Found</h1>
                <p className="text-gray-600 mt-2">The page you're looking for doesn't exist.</p>
              </div>
            </div>
          } 
        />
      </Routes>
    </div>
  )
}

export default App