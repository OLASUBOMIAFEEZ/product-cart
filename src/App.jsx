import { useState, useEffect } from "react";
import productsData from "./data.json";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.name === product.name);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (product) =>
    setCart(cart.filter((item) => item.name !== product.name));

  const increaseQuantity = (product) =>
    setCart(
      cart.map((item) =>
        item.name === product.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  const decreaseQuantity = (product) =>
    setCart(
      cart.map((item) =>
        item.name === product.name && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="App">
      <h1>Product List with Cart</h1>

      <div className="products-grid">
        {productsData.map((product, i) => (
          <div key={i} className="product-card">
            {/* Responsive Images */}
            <picture>
              <source media="(min-width:1024px)" srcSet={`/images/${product.images.desktop}`} />
              <source media="(min-width:768px)" srcSet={`/images/${product.images.tablet}`} />
              <source media="(max-width:767px)" srcSet={`/images/${product.images.mobile}`} />
              <img
                src={`/images/${product.images.thumbnail}`}
                alt={product.name}
                className="product-img"
              />
            </picture>

            <h3>{product.name}</h3>
            <p>₦{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Cart ({cart.length})</h2>
        {cart.length === 0 && <p>Your cart is empty</p>}

        {cart.map((item, i) => (
          <div key={i} className="cart-item">
            <p>{item.name}</p>
            <p>₦{item.price}</p>
            <div className="quantity">
              <button onClick={() => decreaseQuantity(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item)}>+</button>
            </div>
            <button onClick={() => removeFromCart(item)}>Remove</button>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <h3>Total: ₦{total.toFixed(2)}</h3>
            <button onClick={clearCart}>Clear Cart</button>
            <button onClick={() => alert("Order Confirmed! Thank you!")}>
              Confirm Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
