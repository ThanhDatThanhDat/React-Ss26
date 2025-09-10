import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Student from './Student'

export default function Exercise04() {
    const router = createBrowserRouter([
        {
            path:"student",
            element:<Student></Student>
        }
    ])
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}
