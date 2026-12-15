import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from './redux/ShoppingSlice';

const products = [
  { id: 1, name: 'Everyday Backpack', category: 'Accessories', price: 1499, icon: '🎒', color: 'lavender' },
  { id: 2, name: 'Wireless Headphones', category: 'Electronics', price: 2499, icon: '🎧', color: 'peach' },
  { id: 3, name: 'Classic Sneakers', category: 'Footwear', price: 3299, icon: '👟', color: 'mint' },
  { id: 4, name: 'Ceramic Coffee Mug', category: 'Home', price: 599, icon: '☕', color: 'blue' },
];

const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);

function ShoppingCard() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.shopping.cartItems);
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="shop-page">
      <header className="shop-header">
        <a className="brand" href="#home" aria-label="Daylight Shop home">
          <span className="brand-mark">d</span>
          <span>daylight<span className="brand-light"> shop</span></span>
        </a>
        <a className="cart-link" href="#cart" aria-label={`Shopping cart, ${itemCount} items`}>
          <span aria-hidden="true">🛍️</span>
          <span>Cart</span>
          <span className="cart-count">{itemCount}</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div>
          <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>
          <h1>Good things,<br />picked for you.</h1>
          <p className="hero-copy">Thoughtful finds for everyday living. Add something lovely to your cart.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span>✦</span>
          <span>🛒</span>
          <span>✳</span>
        </div>
      </section>

      <div className="shop-layout">
        <section className="products-section" aria-labelledby="products-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE GOOD STUFF</p>
              <h2 id="products-heading">Shop our picks</h2>
            </div>
            <span className="product-count">{products.length} lovely finds</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-art ${product.color}`} aria-hidden="true">
                  <span>{product.icon}</span>
                  <span className="art-sparkle">✦</span>
                </div>
                <div className="product-details">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <div className="product-buy-row">
                    <span className="product-price">{formatPrice(product.price)}</span>
                    <button
                      className="add-button"
                      type="button"
                      onClick={() => dispatch(addToCart(product))}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <span aria-hidden="true">＋</span> Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="cart-panel" id="cart" aria-labelledby="cart-heading">
          <div className="cart-heading-row">
            <div>
              <p className="eyebrow">YOUR PICKS</p>
              <h2 id="cart-heading">Your cart <span>({itemCount})</span></h2>
            </div>
            <span className="cart-bag" aria-hidden="true">🛍️</span>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-cart-icon" aria-hidden="true">🛒</span>
              <h3>Your cart is waiting</h3>
              <p>Pick something you love and it’ll show up here.</p>
            </div>
          ) : (
            <>
              <ul className="cart-items">
                {cartItems.map((item) => (
                  <li className="cart-item" key={item.id}>
                    <div className={`cart-item-art ${item.color}`} aria-hidden="true">{item.icon}</div>
                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p>{formatPrice(item.price)}</p>
                      <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          disabled={item.quantity <= 1}
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => dispatch(increaseQuantity(item.id))}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-end">
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                      <button
                        className="remove-button"
                        type="button"
                        aria-label={`Remove ${item.name} from cart`}
                        onClick={() => dispatch(removeFromCart(item.id))}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="cart-summary">
                <div className="subtotal-row">
                  <span>Subtotal</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
                <p>Shipping and taxes calculated at checkout.</p>
                <button className="checkout-button" type="button">
                  Continue to checkout <span aria-hidden="true">→</span>
                </button>
              </div>
            </>
          )}
        </aside>
      </div>
      <footer className="shop-footer">Made for your everyday ✦</footer>
    </main>
  );
}

export default ShoppingCard;
