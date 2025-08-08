import React, { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart, FaChevronDown, FaChevronUp, FaFacebook, FaTwitter, FaShare } from 'react-icons/fa';
import { useWishlist } from '../../context/WishlistContext';

function ProductFull({ product }) {
  const { wishlist, toggleWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(product.images?.[0] || product.image);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.color || null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [showDescription, setShowDescription] = useState(false);
  const [showReturn, setShowReturn] = useState(false);

  useEffect(() => {
    setSelectedImage(product.images?.[0] || product.image);
    setSelectedColor(product.color || null);
    setSelectedSize(null);
    setQuantity(1);
  }, [product]);

  const increaseQuantity = () => {
    if (quantity < 50) setQuantity(q => q + 1);
  };
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(q => q - 1);
  };

  const availableSizes = ['S', 'M', 'L'];

 
  const isInWishlist = wishlist.some(item => item.id === product.id);

  return (
    <div className="flex flex-col md:flex-row gap-5 container">
     
      <div className="w-full md:w-1/2">
        <div className="mb-4">
          <img
            src={selectedImage}
            alt={product.title}
            className="h-[500px] object-cover rounded-lg w-[500px]"
          />
        </div>
        <div className="flex gap-3 overflow-x-auto">
          {(product.images || [product.image]).map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${product.title} thumbnail ${i + 1}`}
              onClick={() => setSelectedImage(img)}
              className={`w-20 h-20 object-contain rounded cursor-pointer border ${
                selectedImage === img ? 'border-blue-600' : 'border-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

     
      <div className="w-full md:w-1/2">
        <h2 className="text-3xl font-bold mb-3">{product.title}</h2>
        <p className="text-2xl font-semibold mb-2">₼{product.price.toLocaleString()}</p>
        {product.oldPrice && (
          <p className="line-through text-gray-500 mb-2">₼{product.oldPrice.toLocaleString()}</p>
        )}

        
        <button
          onClick={() => toggleWishlist(product)}
          aria-label="Add to wishlist"
          className="mb-6 text-2xl"
        >
          {isInWishlist ? (
            <FaHeart className="text-red-600" />
          ) : (
            <FaRegHeart />
          )}
        </button>

       
        <div className="mb-4">
          <p className="font-semibold mb-2">Size</p>
          <div className="flex gap-2">
            {availableSizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`border px-4 py-2 transition ${
                  selectedSize === size ? 'bg-black text-white' : 'hover:bg-black hover:text-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

       
        <div className="mb-4">
          <p className="font-semibold mb-2">Color</p>
          <div className="flex gap-2">
            {[product.color].map((color, i) => (
              <div
                key={i}
                onClick={() => setSelectedColor(color)}
                title={color}
                style={{ backgroundColor: color.toLowerCase() }}
                className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                  selectedColor === color ? 'border-black' : 'border-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

      
        <div className="mb-6 flex items-center gap-4 flex-wrap">
          <span className="font-semibold">Quantity:</span>
          <div className="flex items-center border rounded overflow-hidden">
            <button onClick={decreaseQuantity} className="px-4 py-2 hover:bg-gray-100">-</button>
            <span className="px-4">{quantity}</span>
            <button onClick={increaseQuantity} className="px-4 py-2 hover:bg-gray-100">+</button>
          </div>
          <button className="border border-black text-black px-6 py-2 rounded hover:bg-black hover:text-white transition ml-2">
            Add to cart
          </button>
        </div>

        <button className="w-full bg-black text-white px-6 py-3 rounded mb-6">Buy it now</button>

        
        <div className="mb-6">
          <div
            onClick={() => setShowDescription(!showDescription)}
            className="border-t border-b border-gray-200 py-3 cursor-pointer flex justify-between items-center"
          >
            <span className="font-semibold">Description</span>
            {showDescription ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          {showDescription && (
            <p className="mt-2 text-gray-700">{product.description || "No description available."}</p>
          )}

          <div
            onClick={() => setShowReturn(!showReturn)}
            className="border-b py-3 cursor-pointer border-gray-200 flex justify-between items-center mt-2"
          >
            <span className="font-semibold">Return Policy</span>
            {showReturn ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          {showReturn && (
            <p className="mt-2 text-gray-700">
              30 days money back guarantee. 24/7 support. Fast shipping.
            </p>
          )}
        </div>

        
        <div className="flex gap-4">
          <a href="#" className="flex items-center gap-2 border p-2 rounded hover:bg-gray-100">
            <FaFacebook /> Facebook
          </a>
          <a href="#" className="flex items-center gap-2 border p-2 rounded hover:bg-gray-100">
            <FaTwitter /> Twitter
          </a>
          <a href="#" className="flex items-center gap-2 border p-2 rounded hover:bg-gray-100">
            <FaShare /> Share
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProductFull;