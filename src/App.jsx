import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import Dashbord from './pages/dashbord/dashbord'
import Login from './login/login'
import Others from './pages/others/others'
import Categories from './pages/others/сategories'
import Brands from './pages/others/brands'
import Banners from './pages/others/banners'
import Orders from './pages/orders/orders'
import Products from './pages/products/products'
import ProductsAddPage from './pages/products/productsAddPage'
import ProductsEditPage from './pages/products/productsEdit'
``
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login/>,
    },
    {
      path: "/",
      element: <Layout/>,
      children: [
        {
          index: true,
          element: <Dashbord/>
        },
        {
          path: "/others",
          element: <Others/>,
          children:[
            {
              index: true,
              element: <Categories/>
            },
            {
              path:'/others/brands',
              element: <Brands/>
            },
            {
              path:'/others/banners',
              element: <Banners/>
            }
          ]
        },
        {
          path: '/orders',
          element: <Orders/>
        },
        {
          path: '/products',
          element: <Products/>,
        },
        {
          path: '/products/addPage',
          element: <ProductsAddPage/>
        },
        {
          path: '/products/editPage/:id',
          element: <ProductsEditPage/>
        }
      ]
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
