import React from 'react';
import { FaHeart, FaEye, FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext'; 
import { useBasket } from '../../context/BasketContext'; 

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToBasket, openBasket } = useBasket();

  const isInWishlist = wishlist.some(item => item.id === product.id);

  const handleAddToBasket = () => {
    addToBasket(product);
    openBasket();
  };

 
  const goToProductPage = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div 
      className="relative rounded-lg overflow-hidden group cursor-pointer"
      onClick={goToProductPage}  
    >
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-72 object-cover rounded-lg"
      />

      
      {product.sale && (
        <span className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 rounded">
          Sale
        </span>
      )}
      {product.soldOut && (
        <span className="absolute top-3 left-3 bg-gray-700 text-white text-xs px-2 py-1 rounded">
          Sold Out
        </span>
      )}

     
      <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" onClick={(e) => e.stopPropagation()}>
       

        <button
          onClick={() => toggleWishlist(product)}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          className={"p-2 rounded-full bg-white shadow hover:bg-gray-100"}
        >
          <FaHeart
            className={`text-lg cursor-pointer ${
              isInWishlist ? 'text-red-600' : 'text-gray-400 hover:text-red-500'
            }`}
          />
        </button>

        <button
          onClick={() => navigate(`/product/${product.id}`)}
          title="View product"
          className="p-2 rounded-full bg-white shadow hover:bg-gray-100"
        >
          <FaEye className="text-gray-700 cursor-pointer text-lg" />
        </button>

        <button
          onClick={handleAddToBasket}
          title="Add to cart"
          className="p-2 rounded-full bg-white shadow hover:bg-gray-100"
        >
          <FaPlus className="text-blue-500 cursor-pointer text-lg" />
        </button>
      </div>

     
      <div className="mt-3 text-center">
        <h3 className="font-semibold text-[16px]">{product.title}</h3>
        <p className="text-gray-600 mt-1 mb-1">
          {product.oldPrice && (
            <span className="line-through mr-2 text-sm text-gray-400">
              ₼{product.oldPrice.toLocaleString()}
            </span>
          )}
          <span className="text-black font-medium">₼{product.price.toLocaleString()}</span>
        </p>
      </div>
    </div>
  );
}

export default ProductCard;