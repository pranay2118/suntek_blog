import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Register from './components/Register'
import AddArticle from './components/AddArticle'
import Login from './components/Login'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import UserProfile from './components/userprofile'
import UserDashbord from './components/UserDashbord'
import AuthorDashbord from './components/AuthorDashbord'
import AdminDashbord from './components/AdminDashbord'

import { Toaster } from "react-hot-toast";
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'




function App() {
  const routerObj = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "register",
          element: <Register />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "userprofile",

          element: (
             <ProtectedRoute allowedRoles={["USER"]}>
              <UserDashbord />
             </ProtectedRoute>
          ),
        },
        {
          path: "authorprofile",

          element: (
            <ProtectedRoute allowedRoles={["AUTHOR"]}>
              <AuthorDashbord />
            </ProtectedRoute>
          ),
        },
        ,{
          path:"adminProfile",
          element :
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashbord/>
          </ProtectedRoute>
        },
          {
            path:"add-article",
            element:
            <ProtectedRoute allowedRoles={["AUTHOR"]}>
              <AddArticle/>
            </ProtectedRoute>
           },
           {
            path:"*",
            element:<ErrorBoundary/>
           }

      ],
    },
  ]);
  
  return (
    <>
    <Toaster position='top-center' reverseOrder={false}/>
    <RouterProvider router={routerObj}/>
    </>
  )
}

export default App
