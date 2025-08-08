import React from 'react'
import Topbar from './Topbar'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom';
import BasketSidebar from '../basket/BasketSidebar';
import { useBasket } from '../../context/BasketContext';


function Layout()  {
  const {isBasketOpen, closeBasket } = useBasket()
  return (
    <>
        <Topbar />
        <Navbar />
        <BasketSidebar isOpen={isBasketOpen} onClose={closeBasket} />
        <Outlet />
        <Footer />
    </>
  );
}

export default Layout