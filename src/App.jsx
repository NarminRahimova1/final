import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './components/pages/Home/Home'
import AboutUs from './components/pages/AboutUs/AboutUs'
import Team from './components/pages/Team/Team'
import Faq from './components/pages/Faq/Faq'
import Contact from './components/pages/Contact/Contact'
import Shop from './components/pages/Shop/Shop'
import ProductPage from './components/pages/ProductPage/ProductPage'
import Wishlist from './components/pages/Wishlist/Wishlist'
import { WishlistProvider } from './context/WishlistContext'
import Blog from './components/pages/Blog/Blog'
import BlogDetails from './components/pages/BlogDetails/BlogDetails'
import { BasketProvider } from './context/BasketContext'
import ProductFull from './components/productFull/ProductFull'
import BasketPage from './components/basket/BasketPage'


function App() {
  return (
   <BrowserRouter>
   <BasketProvider>
   <WishlistProvider>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<AboutUs />} />
        <Route path="team" element={<Team />} />
        <Route path="faq" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
         <Route path="shop" element={<Shop />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="wishlist" element={<Wishlist />} />
           <Route path="blog" element={<Blog />} />
           <Route path="blog/:id" element={<BlogDetails />} />
           <Route path="product-full/:id" element={<ProductFull />} />
            <Route path="basket" element={<BasketPage />} />
       
      
      </Route>
    </Routes>
    </WishlistProvider>
    </BasketProvider>
   </BrowserRouter>
  )
}

export default App;