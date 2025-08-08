import React, { useState } from 'react';
import { FaPlus, FaEye, FaHeart } from "react-icons/fa6";
import products from '../../data/productsData';
import { Rate } from 'antd';
import { useWishlist } from '../../context/WishlistContext';
import { useBasket } from '../../context/BasketContext';  
import { useNavigate } from 'react-router-dom';  
function FeaturedProducts() {
  const [hoveredProductId, setHoveredProductId] = useState(null);
  const { wishlist, toggleWishlist } = useWishlist();
  const { basket, setBasket } = useBasket();  
  const navigate = useNavigate();

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  
  const addToCart = (product) => {
    
    const exist = basket.find(item => item.id === product.id);
    if (exist) {
      setBasket(basket.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setBasket([...basket, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="container py-12">
      <h2 className="text-3xl font-semibold text-center mb-2">Featured Products</h2>
      <p className="text-center text-gray-600 mb-8">We have your occasion covered</p>

      <div className="grid grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="flex flex-col cursor-pointer relative"
            onMouseEnter={() => setHoveredProductId(item.id)}
            onMouseLeave={() => setHoveredProductId(null)}
          >
           
            <div className="relative rounded-lg flex items-center justify-center group h-[320px] w-[320px]">
              <img
                src={hoveredProductId === item.id && item.hoverImage ? item.hoverImage : item.image}
                alt={item.title}
                className="rounded-lg w-full h-full object-cover"
              />

             
              {item.sale && (
                <span className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 rounded">Sale</span>
              )}

             
              <div className="absolute bottom-5 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="bg-white rounded-full shadow hover:bg-gray-100"
                  title="Add to cart"
                  onClick={() => addToCart(item)}  
                >
                  <FaPlus className="text-blue-500 p-2 text-[35px] cursor-pointer" />
                </button>
                <button
                  className="bg-white rounded-full shadow hover:bg-gray-100"
                  title="View product"
                  onClick={() => navigate(`/product/${item.id}`)}  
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

             
              {item.rating && item.rating > 0 && (
                <div className="flex justify-center mb-1">
                  <Rate allowHalf value={item.rating} disabled style={{ color: '#22c55e' }} />
                </div>
              )}

             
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

export default FeaturedProducts;