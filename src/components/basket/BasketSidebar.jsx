import React from 'react';
import { useBasket } from '../../context/BasketContext';

function BasketSidebar({ isOpen, onClose }) {
  const { basket, basketTotal, increaseQuantity, decreaseQuantity, removeFromBasket } = useBasket();

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-5 transform transition-transform duration-300 z-50 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <button
        onClick={onClose}
        className="mb-4 text-gray-700 hover:text-gray-900 font-bold"
      >
        Close ×
      </button>

      <h2 className="text-2xl font-semibold mb-4">Your Basket</h2>

      {basket.length === 0 ? (
        <p>Your basket is empty.</p>
      ) : (
        <ul className="space-y-4">
          {basket.map(item => (
            <li key={item.id} className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p>₼{item.price.toLocaleString()}</p>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="px-2 py-1 border rounded"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="px-2 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={() => removeFromBasket(item.id)}
                className="text-red-600 font-bold"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3 className="text-xl font-bold mt-6">Total: ₼{basketTotal.toLocaleString()}</h3>
    </div>
  );
}

export default BasketSidebar;