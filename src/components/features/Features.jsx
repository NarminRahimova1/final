import React from 'react';
import { FaCarSide, FaGift, FaCrown } from "react-icons/fa";
import { CiCreditCard1 } from "react-icons/ci";


const featuresData = [
  {
    id: "shipping",
    icon: <FaCarSide />,
    title: "Free Shipping",
    info: "On all orders over $75.00",
  },
  {
    id: "moneyback",
    icon: <FaGift />,
    title: "Money Back",
    info: "30 days money back guarantee",
  },
  {
    id: "support",
    icon: <FaCrown />,
    title: "Friendly Support",
    info: "Team always ready for you",
  },
  {
    id: "payment",
    icon: <CiCreditCard1 />,
    title: "Secure Payment",
    info: "100% secure payment",
  },
];

function Features() {
  return (
    <div className="container flex flex-wrap justify-between items-center p-4 gap-6">
      {featuresData.map(({ id, icon, title, info }) => (
        <div key={id} className="flex items-center max-w-xs">
          <span
            className="text-[50px] mr-4 text-[#121212BF]"
            aria-hidden="true"
          >
            {icon}
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold uppercase text-[#121212]">
              {title}
            </h3>
            <p className="text-[15px] text-[#121212BF]">{info}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Features;