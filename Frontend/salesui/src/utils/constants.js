export const ROLES = {
  MANAGER: 'MANAGER',
  SALESPERSON: 'SALESPERSON',
  CUSTOMER: 'CUSTOMER'
}

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CANCELLED: 'CANCELLED'
}

export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Books',
  'Home',
  'Sports',
  'Beauty',
  'Automotive',
  'Other'
]

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh-token'
  },
  USERS: {
    PROFILE: '/users/me',
    SALESPERSONS: '/users/salespersons',
    CREATE_SALESPERSON: '/users/salesperson'
  },
  PRODUCTS: {
    BASE: '/products'
  },
  ORDERS: {
    BASE: '/orders',
    MY_ORDERS: '/orders/my-orders',
    TEAM_ORDERS: '/orders/team-orders'
  }
}

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  MANAGER: {
    DASHBOARD: '/manager/dashboard',
    SALESPERSONS: '/manager/salespersons',
    PRODUCTS: '/manager/products',
    ORDERS: '/manager/orders',
    ANALYTICS: '/manager/analytics'
  },
  SALESPERSON: {
    DASHBOARD: '/salesperson/dashboard',
    LEADS: '/salesperson/leads',
    CREATE_ORDER: '/salesperson/create-order',
    MY_ORDERS: '/salesperson/my-orders'
  },
  CUSTOMER: {
    DASHBOARD: '/customer/dashboard',
    MY_ORDERS: '/customer/my-orders',
    PROFILE: '/customer/profile'
  },
  PROFILE: '/profile'
}