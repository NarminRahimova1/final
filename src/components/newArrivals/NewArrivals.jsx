import React, { useState } from 'react';
import { FaPlus, FaEye, FaHeart, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import products from '../../data/productsData';
import { useWishlist } from '../../context/WishlistContext';
import { useBasket } from '../../context/BasketContext'; 

function NewArrivals() {
  const newArrivalsItems = products.slice(4, 8);
  const [hoveredProductId, setHoveredProductId] = useState(null);
  const [hoveredIcon, setHoveredIcon] = useState(null);

  const { wishlist, toggleWishlist } = useWishlist();
  const { addToBasket } = useBasket(); 

  const navigate = useNavigate();

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  const handleAddToBasket = (product) => {
    addToBasket(product);
    
  };

  return (
    <div className="container py-12">
      <h2 className="text-3xl font-semibold text-center mb-2">New Arrivals</h2>
      <p className="text-center text-gray-600 mb-8">
        The best quality products are waiting for you & choose it now.
      </p>

      <div className="grid grid-cols-4 gap-6">
        {newArrivalsItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col cursor-pointer relative"
            onMouseEnter={() => setHoveredProductId(item.id)}
            onMouseLeave={() => {
              setHoveredProductId(null);
              setHoveredIcon(null);
            }}
          >
            <div className="relative rounded-lg flex items-center justify-center group h-[320px] w-[320px]">
              <img
                src={hoveredProductId === item.id && item.hoverImage ? item.hoverImage : item.image}
                alt={item.title}
                className="object-cover h-full w-full rounded-lg"
              />

              {item.sale && (
                <span className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 rounded">
                  Sale
                </span>
              )}

              {item.soldOut && (
                <span className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 rounded">
                  Sold Out
                </span>
              )}

              <div className="absolute bottom-5 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="relative">
                  {item.soldOut ? (
                    <>
                      <button
                        className="bg-white rounded-full shadow cursor-not-allowed"
                        onMouseEnter={() => setHoveredIcon(item.id)}
                        onMouseLeave={() => setHoveredIcon(null)}
                        disabled
                      >
                        <FaShoppingCart className="text-gray-400 p-2 text-[35px]" />
                      </button>
                      {hoveredIcon === item.id && (
                        <div className="absolute left-1/2 -translate-x-1/2 mt-1 text-xs bg-white text-gray-500 px-3 py-1 rounded shadow border border-gray-200 whitespace-nowrap">
                           Not available
                        </div>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => handleAddToBasket(item)}
                      className="bg-white rounded-full shadow hover:bg-gray-100"
                      title="Add to cart"
                    >
                      <FaPlus className="text-blue-500 p-2 text-[35px] cursor-pointer" />
                    </button>
                  )}
                </div>

                <button
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="bg-white rounded-full shadow hover:bg-gray-100"
                  title="View product"
                >
                  <FaEye className="text-gray-700 p-2 text-[35px] cursor-pointer" />
                </button>

                <button
                  onClick={() => toggleWishlist(item)}
                  className="bg-white rounded-full shadow hover:bg-gray-100"
                  title={isInWishlist(item.id) ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <FaHeart
                    className={`p-2 text-[35px] cursor-pointer ${
                      isInWishlist(item.id) ? 'text-red-600' : 'text-gray-400'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-[16px] font-semibold">{item.title}</h3>

              <p className="text-gray-600">
                {item.oldPrice && (
                  <span className="line-through mr-2 text-sm text-gray-400">
                    m.{item.oldPrice.toLocaleString()}
                  </span>
                )}
                <span className="text-black font-medium">
                  m.{item.price.toLocaleString()}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewArrivals;