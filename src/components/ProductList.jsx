import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../features/cart/CartSlice';
import CartItem from './CartItem';

const plantsArray = [
  {
    category: 'Indoor Plants',
    plants: [
      { name: 'Monstera Deliciosa', image: 'https://images.unsplash.com/photo-1416879595882-3376c0f18211?w=500', cost: '$25' },
      { name: 'Snake Plant', image: 'https://images.unsplash.com/photo-1593482868631-5a79173a9c89?w=500', cost: '$18' },
      { name: 'Pothos', image: 'https://images.unsplash.com/photo-1530550116997-d418edda0d96?w=500', cost: '$15' },
      { name: 'Fiddle Leaf Fig', image: 'https://images.unsplash.com/photo-1583225334486-31bd0938e9ed?w=500', cost: '$40' },
      { name: 'Peace Lily', image: 'https://images.unsplash.com/photo-1571330836757-c75d70a37296?w=500', cost: '$22' },
      { name: 'Rubber Plant', image: 'https://images.unsplash.com/photo-1602989821559-412dbe62a194?w=500', cost: '$28' },
    ],
  },
  {
    category: 'Succulents & Cacti',
    plants: [
      { name: 'Echeveria', image: 'https://images.unsplash.com/photo-1505533667449-e32ea6f198cf?w=500', cost: '$12' },
      { name: 'Haworthia', image: 'https://images.unsplash.com/photo-1459411554886-84bcdbfaa9da?w=500', cost: '$14' },
      { name: 'Golden Barrel Cactus', image: 'https://images.unsplash.com/photo-1462557394014-212666be9699?w=500', cost: '$20' },
      { name: 'Jade Plant', image: 'https://images.unsplash.com/photo-1545249317-b4027d627b14?w=500', cost: '$16' },
      { name: 'String of Pearls', image: 'https://images.unsplash.com/photo-1622560488640-2c0d76110d7c?w=500', cost: '$18' },
      { name: 'Aloe Vera', image: 'https://images.unsplash.com/photo-1508022713682-d036510104d1?w=500', cost: '$10' },
    ],
  },
  {
    category: 'Outdoor Plants',
    plants: [
      { name: 'Rose Bush', image: 'https://images.unsplash.com/photo-1593942186876-44910a3e4749?w=500', cost: '$24' },
      { name: 'Lavender', image: 'https://images.unsplash.com/photo-1465362127622-34e3c6075331?w=500', cost: '$17' },
      { name: 'Hosta', image: 'https://images.unsplash.com/photo-1526662585236-7e1bae932cbb?w=500', cost: '$19' },
      { name: 'Daffodil Bulbs', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500', cost: '$13' },
      { name: 'Hydrangea', image: 'https://images.unsplash.com/photo-1526461056266-1c7c8f58e2c2?w=500', cost: '$30' },
      { name: 'Boxwood', image: 'https://images.unsplash.com/photo-1518558118461-3ea407d6138a?w=500', cost: '$35' },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalQuantity = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  const handlePlantsClick = () => {
    setShowCart(false);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand" onClick={onHomeClick}>
          Paradise Nursery
        </div>
        <div className="nav-links">
          <button onClick={onHomeClick}>Home</button>
          <button onClick={handlePlantsClick}>Plants</button>
          <button onClick={handleCartClick} className="cart-icon">
            Cart
            <span className="cart_quantity_count">
              {calculateTotalQuantity()}
            </span>
          </button>
        </div>
      </nav>
      {!showCart ? (
        <div>
          {plantsArray.map((category) => (
            <div key={category.category}>
              <h1 className="category-heading">{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="product-cost">{plant.cost}</p>
                    <button
                      className="add-to-cart"
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name]
                        ? 'Added to Cart'
                        : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
