import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './styles/Showcase.css';

export default function Showcase() {
  const [upperClothes, setUpperClothes] = useState([]);
  const [lowerClothes, setLowerClothes] = useState([]);
  const [footwearClothes, setFootwearClothes] = useState([]);
  const [upperIndex, setUpperIndex] = useState(0);
  const [lowerIndex, setLowerIndex] = useState(0);
  const [footwearIndex, setFootwearIndex] = useState(0);

  useEffect(() => {
    fetchClothesByType();
  }, []);

  const fetchClothesByType = async () => {
    try {
      const res = await axios.get('/api/clothes');
      const allClothes = Array.isArray(res.data) ? res.data : res.data.data || [];
      
      setUpperClothes(allClothes.filter(item => item.type === 'upper'));
      setLowerClothes(allClothes.filter(item => item.type === 'lower'));
      setFootwearClothes(allClothes.filter(item => item.type === 'foot_wear'));
    } catch (err) {
      console.error('Failed to load clothes', err);
    }
  };

  const nextSlide = (type) => {
    if (type === 'upper' && upperClothes.length > 0) {
      setUpperIndex((prev) => (prev + 1) % upperClothes.length);
    } else if (type === 'lower' && lowerClothes.length > 0) {
      setLowerIndex((prev) => (prev + 1) % lowerClothes.length);
    } else if (type === 'footwear' && footwearClothes.length > 0) {
      setFootwearIndex((prev) => (prev + 1) % footwearClothes.length);
    }
  };

  const prevSlide = (type) => {
    if (type === 'upper' && upperClothes.length > 0) {
      setUpperIndex((prev) => (prev - 1 + upperClothes.length) % upperClothes.length);
    } else if (type === 'lower' && lowerClothes.length > 0) {
      setLowerIndex((prev) => (prev - 1 + lowerClothes.length) % lowerClothes.length);
    } else if (type === 'footwear' && footwearClothes.length > 0) {
      setFootwearIndex((prev) => (prev - 1 + footwearClothes.length) % footwearClothes.length);
    }
  };

  const Carousel = ({ items, currentIndex, type }) => (
    <div className="carousel">
      <button className="carousel-btn prev" onClick={() => prevSlide(type)}>‹</button>
      <div className="carousel-content">
        {items.length > 0 ? (
          <img
            src={items[currentIndex].image_url}
            alt={items[currentIndex].clothing_name || 'Clothing item'}
            className="carousel-image"
          />
        ) : (
          <div className="carousel-placeholder">No items</div>
        )}
      </div>
      <button className="carousel-btn next" onClick={() => nextSlide(type)}>›</button>
    </div>
  );

  return (
    <section className="showcase-section">
      <div className="showcase-inner">
        <Carousel items={upperClothes} currentIndex={upperIndex} type="upper" />
        <Carousel items={lowerClothes} currentIndex={lowerIndex} type="lower" />
        <Carousel items={footwearClothes} currentIndex={footwearIndex} type="footwear" />
      </div>
    </section>
  );
}