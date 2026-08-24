import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Analytics from './pages/Analytics'
import CreateReport from './pages/CreateReport'
import ManageCategories from './pages/ManageCategories'
import ManageReports from './pages/ManageReports'
import ManageUsers from './pages/ManageUsers'
import MyReports from './pages/MyReports'
import NotFound from './pages/NotFound'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import ReportDetails from './pages/ReportDetails'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Auth />
    },
    {
      path: '/dashboard',
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      )
    },

    {
      path: '/create-report',
      element: <CreateReport />
    },

    {
      path: '/my-reports',
      element: <MyReports />
    },

    {
      path: '/report/:id',
      element: <ReportDetails />
    },

    {
      path: '/profile',
      element: <Profile />
    },

    {
      path: '/notifications',
      element: <Notifications />
    },

    {
      path: '/admin',
      element: (
        <AdminDashboard>
          <AdminDashboard />
        </AdminDashboard>
      )
    },
    {
      path: '/admin/analytics',
      element: <Analytics />
    },
    {
      path: '/admin/reports',
      element: <ManageReports />
    },
    {
      path: '/admin/categories',
      element: <ManageCategories />
    },
    {
      path: '/admin/users',
      element: <ManageUsers />
    },

    {
      path: '*',
      element: <NotFound />
    }

  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
