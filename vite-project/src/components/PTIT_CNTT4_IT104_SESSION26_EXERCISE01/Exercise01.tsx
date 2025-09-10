import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Products from './Products'
import ProductDetail from './ProductDetail'

export default function Exercise01() {
  const router = createBrowserRouter([
    {
      path: "products",
      element: <Products></Products>
    },
    {
      path: "products/:id",
      element: <ProductDetail></ProductDetail>
    },
  ])
  return (
    <div>
      <h1>REACT ROUTER DOM</h1>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}
