# Sales Management System - Frontend

A modern React-based frontend for the Sales Management System with role-based access control.

## Features

- **Role-based Authentication**: Manager, Salesperson, and Customer roles
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Built with React, Tailwind CSS, and Lucide icons
- **State Management**: Redux Toolkit for global state management
- **API Integration**: Axios-based services for backend communication
- **Protected Routes**: Role-based route protection
- **Real-time Notifications**: Toast notifications for user feedback

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **React Hot Toast** - Notification system

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Backend API running on `http://localhost:8080`

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── app/                    # Redux store and slices
├── components/             # Reusable UI components
│   ├── common/            # Common components (Navbar, Loader, etc.)
│   └── forms/             # Form components
├── pages/                 # Page components
│   ├── auth/              # Authentication pages
│   ├── manager/           # Manager-specific pages
│   ├── salesperson/       # Salesperson-specific pages
│   └── customer/          # Customer-specific pages
├── services/              # API service functions
├── hooks/                 # Custom React hooks
├── utils/                 # Utility functions and constants
└── App.jsx               # Main app component
```

## User Roles & Access

### Customer
- Register and login
- View personal dashboard
- View order history
- Update profile

### Salesperson
- Login (created by manager)
- View sales dashboard
- Create and manage orders
- Track performance metrics

### Manager
- Login (self-registered as customer, then promoted)
- View manager dashboard
- Create and manage salespersons
- Manage products (CRUD operations)
- View team performance and analytics

## API Integration

The frontend communicates with the backend API running on `http://localhost:8080`. All API calls are handled through service files in the `src/services/` directory.

### Authentication Flow

1. User logs in → Receives JWT token
2. Token stored in localStorage and Redux store
3. Token automatically included in API requests
4. Protected routes check authentication status
5. Role-based access control enforced

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Sales Management System
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.