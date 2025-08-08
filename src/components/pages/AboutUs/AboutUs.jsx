import React from 'react'
import PageHeader from '../../common/PageHeader'
import SharedSlider from '../../common/SharedSlider'

import about1 from '../../../assets/images/about1.webp'
import about2 from '../../../assets/images/about2.webp'

import { FaCheck, FaCarSide, FaGift, FaCrown } from "react-icons/fa6"
import { HiMiniArrowUpRight } from "react-icons/hi2"
import Marquee from 'react-fast-marquee'
import { IoIosStar } from "react-icons/io"

function AboutUs() {
  return (
    <main className="mt-5 relative">
      {/* Page Header */}
      <PageHeader title="About Us" path="/about-us" />

      {/* Introduction Section */}
      <section className="container flex flex-row gap-10 items-center">
        <div className="w-1/2">
          <img src={about1} alt="About" className="w-full h-auto object-cover rounded" />
        </div>
        <div className="w-1/2">
          <h2 className="text-[30px] font-bold mb-4">Our dream is to be a global fashion brand</h2>
          <p className="text-gray-600 mb-6">
            The Best electronics products continue to drive innovation and shape the way we live,
            work, and interact with our environment. This can include hands-on demonstrations
            and functionalities, allowing customers to experience the product before purchase.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <p className="flex items-center gap-2 text-gray-700"><FaCheck /> Latest Technology</p>
            <p className="flex items-center gap-2 text-gray-700"><FaCheck /> Quick Servicing</p>
            <p className="flex items-center gap-2 text-gray-700"><FaCheck /> Best R&D Team</p>
            <p className="flex items-center gap-2 text-gray-700"><FaCheck /> Expert Team</p>
          </div>
          <button className="bg-black text-white px-6 py-3 rounded flex gap-[8px] items-center cursor-pointer">
            Shop Now <HiMiniArrowUpRight />
          </button>
        </div>
      </section>

      {/* Cards */}
      <section className="container my-[40px] flex justify-between gap-6">
        <div className="border border-gray-200 rounded p-8 flex flex-col items-center text-center w-1/3">
          <FaCarSide className="text-[50px] mb-3 text-[#121212BF]" />
          <h3 className="text-[16px] font-bold uppercase text-[#121212]">Free Shipping</h3>
          <p className="text-[15px] text-[#121212BF]">On all orders $75.00</p>
        </div>
        <div className="border border-gray-200 rounded p-8 flex flex-col items-center text-center w-1/3">
          <FaGift className="text-[50px] mb-3 text-[#121212BF]" />
          <h3 className="text-[16px] font-bold uppercase text-[#121212]">Free Shipping</h3>
          <p className="text-[15px] text-[#121212BF]">On all orders over $75.00</p>
        </div>
        <div className="border border-gray-200 rounded p-8 flex flex-col items-center text-center w-1/3">
          <FaCrown className="text-[50px] mb-3 text-[#121212BF]" />
          <h3 className="text-[16px] font-bold uppercase text-[#121212]">Money Back</h3>
          <p className="text-[15px] text-[#121212BF]">30 days money back guarantee</p>
        </div>
      </section>

      {/* Story - Mission - Vision */}
      <section className="container flex flex-row gap-10 items-center">
        <div className="w-1/2">
          <h2 className="text-[28px] font-semibold mb-3">Our story and how we grow up</h2>
          <p className="text-gray-600 mb-6">
            The Best electronics products continue to drive innovation and shape the way we live, work,
            and interact with our environment.
          </p>
          <h4 className="text-[22px] font-semibold mb-2">Our Mission</h4>
          <p className="text-gray-600 mb-6">
            To be world’s most innovative company by offering next-gen tech and excellent customer experience.
          </p>
          <h4 className="text-[22px] font-semibold mb-2">Our Vision</h4>
          <p className="text-gray-600">
            Shape the way people connect with technology by providing unmatched service and quality.
          </p>
        </div>
        <div className="w-1/2 mb-[30px]">
          <img src={about2} alt="Our Story" className="w-full object-cover rounded-lg" />
        </div>
      </section>

      {/* Team Section */}
      <section className="my-10">
        <div className="container text-center mb-5">
          <h2 className="font-semibold text-[30px] mb-[10px]">Player’s behind the screen</h2>
          <p>
            Smartwatches provide quick access to notifications, calls, messages, and apps right on your wrist,
            reducing the need to constantly check your phone.
          </p>
        </div>
        <SharedSlider />
      </section>

      {/* Marquee */}
      <div className="border-y border-gray-200 py-4">
        <Marquee speed={50} pauseOnHover={true} gradient={false} className="text-[20px]">
          <div className="flex items-center whitespace-nowrap gap-x-5">
            <span>Welcome to our store</span><IoIosStar />
            <span>Welcome to our store</span><IoIosStar />
            <span>Welcome to our store</span><IoIosStar />
            <span>Welcome to our store</span><IoIosStar />
          </div>
        </Marquee>
      </div>
    </main>
  )
}

export default AboutUs