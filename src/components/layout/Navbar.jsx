import React from 'react';
import { Link } from 'react-router-dom';
import { IoChevronDown } from "react-icons/io5";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import logo from '../../assets/images/logo.avif'; 
import productsData from '../../data/productsData'; 
import { useWishlist } from '../../context/WishlistContext';  
import { useBasket } from '../../context/BasketContext';  

function Navbar() {
  const { wishlist } = useWishlist();
  const { basketCount, openBasket } = useBasket();

  return (
    <div className="navbar container py-5">
      <div className="flex items-center justify-between">
       
        <Link to="/" aria-label="Home">
          <img src={logo} alt="Rivon Logo" className="w-[130px]" />
        </Link>

        
        <nav>
          <ul className="flex items-center gap-5 text-[16px] font-semibold text-[#121212]">
            <li><Link to="/">Home</Link></li>

           
            <li className="relative group flex items-center cursor-pointer">
              <Link to="/shop" className="flex items-center gap-1">
                Shop <IoChevronDown className="translate-y-[2px]" />
              </Link>
              <ul className="absolute left-0 top-full mt-5 w-56 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10">
                {productsData.map(product => (
                  <li key={product.id}>
                    <Link to={`/product/${product.id}`} className="block px-4 py-2 hover:bg-gray-100">
                      {product.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            {/* Pages dropdown */}
            <li className="relative group flex items-center cursor-pointer">
              <span className="flex items-center gap-1">
                Pages <IoChevronDown className="translate-y-[2px]" />
              </span>
              <ul className="absolute left-0 top-full mt-5 w-40 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10">
                <li><Link to="/about-us" className="block px-4 py-2 hover:bg-gray-100">About Us</Link></li>
                <li><Link to="/team" className="block px-4 py-2 hover:bg-gray-100">Team</Link></li>
                <li><Link to="/faq" className="block px-4 py-2 hover:bg-gray-100">FAQ</Link></li>
                <li><Link to="/wishlist" className="block px-4 py-2 hover:bg-gray-100">Wishlist</Link></li>
                <li><Link to="/collections" className="block px-4 py-2 hover:bg-gray-100">Collections</Link></li>
              </ul>
            </li>

            {/* Blog dropdown */}
            <li className="relative group flex items-center cursor-pointer">
              <Link to="/blog" className="flex items-center gap-1">
                Blog <IoChevronDown className="translate-y-[2px]" />
              </Link>
              <ul className="absolute left-0 top-full mt-5 w-40 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10">
                <li><Link to="/blog/1" className="block px-4 py-2 hover:bg-gray-100">Blog Details</Link></li>
              </ul>
            </li>

            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-4 text-[23px]">
          <Link to="/wishlist" aria-label="Wishlist" className="relative">
            {wishlist.length > 0 ? (
              <FaHeart color="red" />
            ) : (
              <FaRegHeart />
            )}
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {wishlist.length}
            </span>
          </Link>

          {/* Sidebar açan basket düyməsi */}
          <button
            onClick={openBasket}
            aria-label="Open basket sidebar"
            className="relative"
          >
            <FiShoppingCart />
            {basketCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {basketCount}
              </span>
            )}
          </button>

          {/* Basket səhifəsinə keçid linki */}
          <Link
            to="/basket"
            className="ml-4 text-sm font-semibold underline"
            aria-label="Go to basket page"
          >
            Basket səhifəsi
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;