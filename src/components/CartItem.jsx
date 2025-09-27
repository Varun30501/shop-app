import React from "react";

const CartItem = ({ item, updateQuantity, removeFromCart }) => {
  return (
    <div className="flex justify-between items-center border-b py-2">
      <div className="flex items-center gap-4">
        <img src={item.image} alt={item.title} className="h-16" />
        <div>
          <h3 className="font-semibold">{item.title}</h3>
          <p>${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 bg-gray-300 rounded">-</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 bg-gray-300 rounded">+</button>
        <button onClick={() => removeFromCart(item.id)} className="px-3 py-1 bg-red-500 text-white rounded">Remove</button>
      </div>
    </div>
  );
};

export default CartItem;
