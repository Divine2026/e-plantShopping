import { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import AboutUs from './components/AboutUs';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <h1>Welcome To Paradise Nursery</h1>
          <p className="tagline">
            Healthy, happy plants for every home and office.
          </p>
          <button
            className="get-started-button"
            onClick={handleGetStartedClick}
          >
            Get Started
          </button>
        </div>
      ) : (
        <ProductList onHomeClick={handleHomeClick} />
      )}
      <AboutUs />
    </div>
  );
}

export default App;
