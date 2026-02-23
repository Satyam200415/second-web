import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/common/Layout'
import Home from './components/common/Home'
import Register from './components/common/Register'
import Product from './components/Product'
import Contact from './components/common/Contact'
import NotFound from './components/NotFound'
import Reducer from './components/Reducer'
import Memoization from './components/Memoization'
const router=createBrowserRouter([
  {
    path:'',
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:"register",
        element:<Register/>
      },
      {
        path:"products/:id",
        element:<Product/>
      },
      {
        path:"contact",
        element:<Contact/>
      },
      {
        path:"memoization",
        element:<Memoization/>
      },
      {
        path:"*",
        element:<NotFound/>
      },
      {
        path:"reducer",
        element:<Reducer/>
      },



    ]
  }
])
function App() {
 

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
