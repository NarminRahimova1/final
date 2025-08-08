import React from 'react'
import Hero from '../../hero/Hero'
import Features from '../../features/Features'
import TopTrends from '../../topTrends/TopTrends'
import OnlinePurchase from '../../onlinePurchase/OnlinePurchase'
import Brands from '../../brands/Brands'
import Fashion from '../../fashion/Fashion'
import CardSlider from '../../cardSlider/cardSlider'
import FollowRivon from '../../followRivon/FollowRivon'
import FeaturedProducts from '../../featuredProducts/FeaturedProducts'
import NewArrivals from '../../newArrivals/NewArrivals'
import ProductFull from '../../productFull/ProductFull'
import productsData from '../../../data/productsData'
import BasketSidebar from '../../basket/BasketSidebar'


function Home() {
  const product = productsData[0]
  return (
    <div>
        <Hero />
        <Features />
        <FeaturedProducts />
        <TopTrends />
        <NewArrivals />
        <OnlinePurchase />
        <Brands />
        <ProductFull product={product} />
        <Fashion />
        <CardSlider />
        <FollowRivon />
    </div>
  )
}

export default Home