import React from 'react';
import { useBasket } from '../../context/BasketContext';

function BasketPage() {
  const {
    basket,
    increaseQuantity,
    decreaseQuantity,
    removeFromBasket,
    basketTotal,
  } = useBasket();

  if (basket.length === 0) {
    return (
      <div className="container py-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">Your basket is empty.</h2>
        <p>Add some products to your basket to see them here.</p>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h2 className="text-3xl font-semibold mb-6">Your Basket</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="border-b pb-2">Product</th>
            <th className="border-b pb-2">Price</th>
            <th className="border-b pb-2">Quantity</th>
            <th className="border-b pb-2">Total</th>
            <th className="border-b pb-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {basket.map(item => (
            <tr key={item.id} className="border-b">
              <td className="py-3">{item.title}</td>
              <td className="py-3">₼{item.price.toLocaleString()}</td>
              <td className="py-3">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="px-2 py-1 border rounded mr-2"
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                {item.quantity}
                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="px-2 py-1 border rounded ml-2"
                >
                  +
                </button>
              </td>
              <td className="py-3">₼{(item.price * item.quantity).toLocaleString()}</td>
              <td className="py-3">
                <button
                  onClick={() => removeFromBasket(item.id)}
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-right mt-6 text-xl font-semibold">
        Total: ₼{basketTotal.toLocaleString()}
      </div>
    </div>
  );
}

export default BasketPage;