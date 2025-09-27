import React from "react";

const ProductCard = ({
  product,
  cart,
  addToCart,
  updateQuantity,
  removeFromCart,
}) => {
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div className="border rounded-lg shadow-lg p-4 flex flex-col items-center hover:shadow-xl transition-all duration-300 bg-yellow-300">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mb-3"
      />
      <h2 className="text-lg font-semibold text-gray-800 text-center">
        {product.title}
      </h2>
      <p className="mt-1 text-blue-600 font-bold text-lg">${product.price}</p>
      <p className="text-sm text-gray-700 mt-1 text-center">
        {product.description.slice(0, 80)}...
      </p>
      {/* Buttons here */}

      {cartItem ? (
        <div className="flex items-center gap-2 mt-3 bg-gray-100 p-1 rounded">
          <button
            onClick={() => updateQuantity(product.id, -1)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            -
          </button>
          <span className="px-2 font-semibold">{cartItem.quantity}</span>
          <button
            onClick={() => updateQuantity(product.id, 1)}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition"
          >
            +
          </button>
          <button
            onClick={() => removeFromCart(product.id)}
            className="ml-2 px-2 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
          >
            Remove
          </button>
        </div>
      ) : (
        <button
          onClick={() => addToCart(product)}
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;
