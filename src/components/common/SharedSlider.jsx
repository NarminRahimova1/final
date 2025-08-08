import React from 'react'
import { nanoid } from 'nanoid'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6"
import 'swiper/css'
import 'swiper/css/navigation'

import team1 from '../../assets/images/team1.webp'
import team2 from '../../assets/images/team2.webp'
import team3 from '../../assets/images/team3.webp'
import team4 from '../../assets/images/team4.webp'
import team5 from '../../assets/images/team5.webp'


const defaultTeam = [
  { id: nanoid(), img: team1, name: "Thomas", designation: "DevOps Engineer" },
  { id: nanoid(), img: team2, name: "Amelia", designation: "Managing Engineer" },
  { id: nanoid(), img: team3, name: "Henry", designation: "Software Engineer" },
  { id: nanoid(), img: team4, name: "Dollie Horton", designation: "Marketing" },
  { id: nanoid(), img: team5, name: "Jovan", designation: "Designation" },
]

function SharedSlider({ data = defaultTeam }) {
  return (
    <section className="mb-10 relative">
      <div className="container relative">
        <Swiper
          modules={[Navigation]}
          slidesPerView={4}
          spaceBetween={30}
          navigation={{ nextEl: '.next-btn', prevEl: '.prev-btn' }}
          loop={true}
        >
          {data.map(({ id, img, name, designation }) => (
            <SwiperSlide key={id}>
              <div className="group flex flex-col rounded-lg bg-white pb-5 overflow-hidden border border-gray-200 shadow-sm relative">
                <div className="relative w-full overflow-hidden">
                  <img src={img} alt={name} className="w-full h-full object-cover transform transition duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-50 transition duration-300"></div>
                </div>
                <div className="m-4 text-left">
                  <h2 className="text-[17px] text-[#121212E6] font-bold">{name}</h2>
                  <h6 className="text-[#121212BF] text-[15px] font-semibold">{designation}</h6>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

       
        <button className="prev-btn absolute top-1/2 -translate-y-1/2 left-0 z-30 w-[40px] h-[40px] bg-white border border-gray-300 text-black rounded-full flex items-center justify-center shadow-md">
          <FaChevronLeft />
        </button>
        <button className="next-btn absolute top-1/2 -translate-y-1/2 right-0 z-30 w-[40px] h-[40px] bg-white border border-gray-300 text-black rounded-full flex items-center justify-center shadow-md">
          <FaChevronRight />
        </button>
      </div>
    </section>
  )
}

export default SharedSlider