import { createBrowserRouter } from 'react-router'
import LandingPage from '../pages/LandingPage'
import MethodologyPage from '../pages/MethodologyPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/methodology',
    element: <MethodologyPage />,
  },
])
