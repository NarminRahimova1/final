import React from 'react'
import { useWishlist } from '../../../context/WishlistContext'
import { Link } from 'react-router-dom'
import { FaTrash } from 'react-icons/fa'

function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist()

  return (
    <main className="mt-5 relative">
      {/* Yuxarı Section */}
      <section className="p-[40px] bg-[#f6f6f6] mb-5">
        <div className="container">
          <nav className="text-[16px] mb-5">
            <h1 className="font-bold text-[30px]">Wishlist</h1>
            <Link to="/" className="hover:underline"> Home </Link> / 
            <span className="text-gray-700 ml-1"> Wishlist </span>
          </nav>
        </div>
      </section>

      {/* Kartlar Bloku: ayrı konteyner, ağ fon, padding, shadow və border */}
      <section className="container p-6 rounded-lg">
        {wishlist.length === 0 ? (
          <p className="text-center text-xl mt-10">Your wishlist is empty!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map(product => (
              <div 
                key={product.id} 
                className="flex flex-col cursor-pointer relative rounded-lg shadow-sm bg-white border border-gray-200 hover:shadow-md transition-shadow duration-300"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="rounded-t-lg w-full h-[280px] object-cover"
                />
                <div className="p-4 flex flex-col flex-grow ">
                  <h3 className="text-[16px] font-semibold mb-2">{product.title}</h3>
                  <p className="text-gray-600 mb-4">
                    ₼{product.price.toLocaleString()}
                  </p>
                  </div>
                  <div className="mb-4 mx-auto">
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className=" bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 flex items-center justify-center gap-2"
                  >
                    <FaTrash /> Remove
                  </button>
                  </div>
                
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Wishlist