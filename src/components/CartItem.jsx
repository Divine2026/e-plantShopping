import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../features/cart/CartSlice';

function parseCost(cost) {
  return parseFloat(String(cost).replace(/[$,]/g, '')) || 0;
}

function CartItem({ onContinueShopping }) {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    let total = 0;
    cart.forEach((item) => {
      total += item.quantity * parseCost(item.cost);
    });
    return total;
  };

  const calculateTotalCost = (item) => {
    return item.quantity * parseCost(item.cost);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({ name: item.name, quantity: item.quantity - 1 })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckoutShopping = () => {
    alert('Functionality to be added for future reference');
  };

  const handleContinueShopping = () => {
    onContinueShopping();
  };

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      {cart.map((item) => (
        <div className="cart-item" key={item.name}>
          <img
            className="cart-item-image"
            src={item.image}
            alt={item.name}
          />
          <div className="cart-item-name">{item.name}</div>
          <div className="cart-item-cost">{item.cost}</div>
          <div className="cart-item-controls">
            <button onClick={() => handleDecrement(item)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => handleIncrement(item)}>+</button>
            <span>Total: {calculateTotalCost(item)}</span>
          </div>
          <button
            className="cart-item-delete"
            onClick={() => handleRemove(item)}
          >
            Delete
          </button>
        </div>
      ))}
      <div className="cart-total">
        Total Cart Amount: ${calculateTotalAmount()}
      </div>
      <button
        className="get-started-button1"
        onClick={handleCheckoutShopping}
      >
        Checkout
      </button>
      <button
        className="get-started-button"
        onClick={handleContinueShopping}
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default CartItem;
