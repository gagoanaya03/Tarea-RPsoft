import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import Login from '../features/auth/pages/Login'
import Profile from '../features/profile/pages/profile'
import ProtectedRoute from '../features/auth/components/ProtectedRoute'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'profile',
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: '/',
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
    ],
  },
])
