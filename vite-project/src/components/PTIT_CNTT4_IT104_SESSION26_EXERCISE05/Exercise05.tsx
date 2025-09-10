import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Login'
import Account from './Account'
import PrivateRouter from './PrivateRouter'

export default function Exercise05() {
    const router = createBrowserRouter([
        {
            path:"login",
            element:<Login></Login>
        },
        {
            path:"account",
            element:<PrivateRouter element={<Account></Account>}></PrivateRouter>
        },
        {
            path:"privateRouter",
            element:<PrivateRouter></PrivateRouter>
        },
    ])
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}
