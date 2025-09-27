import React from "react";
import CartItem from "../components/CartItem";

const Cart = ({ cart, updateQuantity, removeFromCart }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountedTotal = total * 0.9;

  return (
    <div className="p-6 min-h-screen bg-green-400">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-gray-800">Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-2">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>
          <div className="mt-4 text-right">
            <p className="text-lg text-gray-800">Total: ${total.toFixed(2)}</p>
            <p className="text-xl font-bold text-gray-900">
              Discounted Total (10% off): ${discountedTotal.toFixed(2)}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
