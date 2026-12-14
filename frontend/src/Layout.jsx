import React from 'react'
import Header from './component/header/Header'
import { Outlet } from 'react-router-dom'
import Footer from './component/footer/Footer'
import { useLocation } from 'react-router-dom'
import HotelReg from './component/HotelReg'
import { Toaster } from 'react-hot-toast'
import { useAppContext } from './context/AppContext'

const Layout = () => {

  const isOwnerPath = useLocation().pathname.includes("owner");
  const { showHotelReg } = useAppContext()
  return (
    <>
      <Toaster />
      {!isOwnerPath && <Header />}
      {showHotelReg && <HotelReg />}
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
