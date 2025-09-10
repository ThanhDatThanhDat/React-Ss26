import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Login'
import Account from './Account'

export default function Exercise06() {
    const router = createBrowserRouter([
        {
            path:"login",
            element:<Login></Login>
        },
        {
          path:"account",
          element:<Account></Account>
        }
    ])
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}
