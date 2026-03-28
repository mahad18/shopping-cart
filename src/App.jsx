import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Cart from "./cart";
import "./App.css";

export default function App() {
  const products = [
    { id: 1, name: "Laptop", price: 500 },
    { id: 2, name: "Headphones", price: 50 },
    { id: 3, name: "Keyboard", price: 30 },
    { id: 4, name: "Mouse", price: 20 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <Router>
      <div className="app">
        {/* Navbar */}
        <nav className="navbar">
          <h1 className="store-title">My Store</h1>
          <Link className="cart-link" to="/cart">
            Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})
          </Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <div className="products-container">
                {products.map((product) => (
                  <div key={product.id} className="product-card">
                    <div className="product-image">
                      {/* Placeholder image */}
                      <img
                        src={`https://via.placeholder.com/150?text=${product.name}`}
                        alt={product.name}
                      />
                    </div>
                    <h2 className="product-name">{product.name}</h2>
                    <p className="product-price">${product.price}</p>
                    <button className="btn btn-add" onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            }
          />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        </Routes>
      </div>
    </Router>
  );
}
