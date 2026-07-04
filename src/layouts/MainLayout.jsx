import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div className='bg-gray-200 min-h-screen'>
        <Navbar/>
        <main>
            <Outlet/>
        </main>
    </div>
  )
}

export default MainLayout