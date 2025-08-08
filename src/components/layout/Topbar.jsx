import React, { useState } from 'react';
import {
  FaPhoneVolume,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaPinterest,
} from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import { MdKeyboardArrowDown } from "react-icons/md";

const socialLinks = [
  { icon: <FaFacebookF />, href: "https://facebook.com", hoverColor: "hover:text-blue-700" },
  { icon: <FaInstagram />, href: "https://instagram.com", hoverColor: "hover:text-pink-500" },
  { icon: <FaYoutube />, href: "https://youtube.com", hoverColor: "hover:text-red-700" },
  { icon: <FaTwitter />, href: "https://twitter.com", hoverColor: "hover:text-blue-400" },
  { icon: <FaPinterest />, href: "https://pinterest.com", hoverColor: "hover:text-red-500" },
];

function Topbar() {
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const [currency, setCurrency] = useState("AZN");
  const [language, setLanguage] = useState("English");

  return (
    <div className="topbar bg-[#090b0a] text-[#ffffffbf] text-sm p-3">
      <div className="container flex items-center justify-between">
        
        <div className="flex items-center gap-2">
          <FaPhoneVolume />
          <a href="tel:+0123456789" className="hover:underline">+0123456789</a>
          <CgMail />
          <a href="mailto:Digizen@domain.com" className="hover:underline">Digizen@domain.com</a>
        </div>

        
        <p>Free Delivery on <b>orders</b> over $260</p>

       
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 text-white focus:outline-none"
            >
              {currency}
              <MdKeyboardArrowDown
                className={`transition-transform duration-300 ${
                  currencyOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {currencyOpen && (
              <ul className="absolute bg-[#222] p-2 mt-1 rounded shadow text-white w-20 z-10">
                {["AZN", "USD", "EUR"].map((cur) => (
                  <li
                    key={cur}
                    className="cursor-pointer hover:bg-gray-700 p-1 rounded"
                    onClick={() => {
                      setCurrency(cur);
                      setCurrencyOpen(false);
                    }}
                  >
                    {cur}
                  </li>
                ))}
              </ul>
            )}
          </div>

          
          <div className="relative">
            <button
              onClick={() => setLanguageOpen(!languageOpen)}
              className="flex items-center gap-1 text-white focus:outline-none"
            >
              {language}
              <MdKeyboardArrowDown
                className={`transition-transform duration-300 ${
                  languageOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {languageOpen && (
              <ul className="absolute bg-[#222] p-2 mt-1 rounded shadow text-white w-28 z-10">
                {["English", "Russian", "Azerbaijani"].map((lang) => (
                  <li
                    key={lang}
                    className="cursor-pointer hover:bg-gray-700 p-1 rounded"
                    onClick={() => {
                      setLanguage(lang);
                      setLanguageOpen(false);
                    }}
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            )}
          </div>

          
          <div className="flex gap-2 text-white text-lg">
            {socialLinks.map(({ icon, href, hoverColor }, index) => (
              <a
                key={index}
                href={href}
                className={`${hoverColor} transition-colors duration-300`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Topbar;