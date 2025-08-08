import React from 'react';
import follow1 from '../../assets/images/follow1.webp';
import follow2 from '../../assets/images/follow2.webp';
import follow3 from '../../assets/images/follow3.webp';
import follow4 from '../../assets/images/follow4.webp';
import follow5 from '../../assets/images/follow5.webp';
import { FaInstagram } from "react-icons/fa";

const followImages = [
  { id: 1, img: follow1 },
  { id: 2, img: follow2 },
  { id: 3, img: follow3 },
  { id: 4, img: follow4 },
  { id: 5, img: follow5 },
];

function FollowRivon() {
  return (
    <div className="py-10">
      <div className="text-center mb-6">
        <h2 className="text-[30px] text-[#121212] font-semibold">Follow @Rivon</h2>
        <p className="text-[16px] text-[#121212CC]">
          The best quality products are waiting for you & choose it now.
        </p>
      </div>
      <div className="flex justify-around items-center flex-wrap gap-4">
        {followImages.map(({ id, img }) => (
          <div
            key={id}
            className="relative group w-[230px] h-[200px] overflow-hidden"
          >
            <img
              src={img}
              alt={`follow-${id}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black bg-opacity-80 rounded-full w-[70px] h-[70px] flex items-center justify-center">
                <FaInstagram className="text-white text-2xl" />
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FollowRivon;