import { useState } from 'react'
import store from './store.js'
import { Provider } from 'react-redux'
import './App.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './components/Home.jsx';
import Navbar from './components/Navbar.jsx';
import Paste from './components/Paste.jsx';
import Viewpaste from './components/Viewpaste.jsx';
import  toast, { Toaster } from 'react-hot-toast';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <div className='h-full'>
        <Navbar/>
         <Home/>
      </div>
    },
    {
      path: "/pastes",
      element: <div>
        <Navbar/>
         <Paste/>
      </div>
    },
    {
      path: "/pastes/:id",
      element: <div>
        <Navbar/>
         <Viewpaste/>
      </div>
    },
    
  ]);


  return (
    <div className='px-4 py-2'>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
