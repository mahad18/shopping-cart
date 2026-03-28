import { Link } from "react-router-dom";

export default function Cart({ cart, setCart }) {
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, qty) => {
    if (qty < 1) return;
    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 mb-6 flex justify-between items-center">
        <Link to="/" className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200">
          Back to Products
        </Link>
        <h1 className="font-bold text-xl">Cart</h1>
      </nav>

      <div className="bg-white p-4 rounded shadow w-full max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-600">Cart is empty.</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="pb-2">Product</th>
                <th className="pb-2">Price</th>
                <th className="pb-2">Quantity</th>
                <th className="pb-2">Total</th>
                <th className="pb-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-2">{item.name}</td>
                  <td className="py-2">${item.price}</td>
                  <td className="py-2">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      className="border rounded w-16 px-1"
                    />
                  </td>
                  <td className="py-2">${(item.price * item.quantity).toFixed(2)}</td>
                  <td className="py-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {cart.length > 0 && (
          <p className="text-right font-bold mt-4">Total: ${total.toFixed(2)}</p>
        )}
      </div>
    </div>
  );
}