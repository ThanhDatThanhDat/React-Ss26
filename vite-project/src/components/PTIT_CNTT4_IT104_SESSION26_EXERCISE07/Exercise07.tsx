import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Teams from './Teams';
import TeamsIndex from './TeamsIndex';
import Team from './Team';

export default function Exercise07() {
  const router = createBrowserRouter([
    {
      path: '/teams',
      element: <Teams />,
      children: [
        {
          index: true,
          element: <TeamsIndex />
        },
        {
          path: ':teamId',
          element: <Team />
        }
      ]
    }
  ]);

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}
