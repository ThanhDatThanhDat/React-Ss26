import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Product from './Product'
import ProductDetail from './ProductDetail'

export default function Exercise02() {

    const router = createBrowserRouter([
        {
            path: "student",
            element: <Product></Product>
        },
        {
            path: "student/:name",
            element: <ProductDetail></ProductDetail>
        }
    ])

  return (
    <div>
        <h1>REACT ROUTER DOM</h1>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}
