// pages/StylingFormPage.jsx
import React from 'react';
import './StylingFormPage.css';

const StylingFormPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted!');
  };

  return (
    <div className="page-wrapper">
      <div className="image-side"></div>

      <div className="form-side">
        <div className="form-container">
          <h2>Style Advisor</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="bodyType">Body Type</label>
            <select id="bodyType" name="bodyType">
              <option value="">Select Body Type</option>
              <option value="slim">Slim</option>
              <option value="athletic">Athletic</option>
              <option value="curvy">Curvy</option>
              <option value="plus">Plus Size</option>
            </select>

            <label htmlFor="preferences">Preferences</label>
            <textarea
              id="preferences"
              name="preferences"
              rows="3"
              placeholder="e.g., casual, elegant, eco-friendly..."
            ></textarea>

            <label htmlFor="color">Preferred Color</label>
            <select id="color" name="color">
              <option value="">Select Color</option>
              <option value="black">Black</option>
              <option value="white">White</option>
              <option value="red">Red</option>
              <option value="blue">Blue</option>
            </select>

            <label htmlFor="budget">Budget</label>
            <select id="budget" name="budget">
              <option value="">Select Budget</option>
              <option value="low">&lt; $50</option>
              <option value="medium">$50 - $150</option>
              <option value="high">&gt; $150</option>
            </select>

            <label htmlFor="material">Material</label>
            <select id="material" name="material">
              <option value="">Select Material</option>
              <option value="cotton">Cotton</option>
              <option value="linen">Linen</option>
              <option value="polyester">Polyester</option>
              <option value="leather">Leather</option>
            </select>

            <label htmlFor="sortBy">Sort By</label>
            <select id="sortBy" name="sortBy">
              <option value="">Sort By</option>
              <option value="popularity">Popularity</option>
              <option value="priceLowHigh">Price: Low to High</option>
              <option value="priceHighLow">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>

            <button type="submit">Show More</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StylingFormPage;
