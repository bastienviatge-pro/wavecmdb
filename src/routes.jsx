import { createBrowserRouter } from 'react-router'
import RootLayout from './components/RootLayout'
import HomePage from './pages/HomePage'
import ItemDetailPage from './pages/ItemDetailPage'
import GraphPage from './pages/GraphPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'items/:id', Component: ItemDetailPage },
      { path: 'graph', Component: GraphPage },
    ],
  },
])
