import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'paintings', name: 'Paintings' },
    { id: 'sculptures', name: 'Sculptures' },
    { id: 'homeware', name: 'Homeware' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'paintings',
      title: 'Forest Whispers',
      description: 'Oil on reclaimed canvas, inspired by ancient woodlands',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2058&q=80',
      price: '£1,200'
    },
    {
      id: 2,
      category: 'sculptures',
      title: 'River Stone Series',
      description: 'Hand-carved from reclaimed marble and river stones',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      price: '£2,800'
    },
    {
      id: 3,
      category: 'homeware',
      title: 'Botanical Candles',
      description: 'Hand-poured with natural wax and pressed botanicals',
      image: '../../../assets/gallery/IMG_5359.heic',
      price: '£45'
    },
    {
      id: 4,
      category: 'paintings',
      title: 'Mountain Dawn',
      description: 'Watercolor on handmade paper, capturing alpine light',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      price: '£950'
    },
    {
      id: 5,
      category: 'sculptures',
      title: 'Driftwood Dreams',
      description: 'Assemblage sculpture from ocean-worn driftwood',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      price: '£1,650'
    },
    {
      id: 6,
      category: 'homeware',
      title: 'Ceramic Vessels',
      description: 'Hand-thrown pottery with natural glazes',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      price: '£180'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title text-center fade-in">Our Collection</h2>
        <p className="section-subtitle text-center fade-in">
          Each piece is unique, crafted with intention and care
        </p>
        
        <div className="gallery-filters fade-in">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="gallery-grid fade-in">
          {filteredItems.map(item => (
            <div key={item.id} className="gallery-item">
              <div className="item-image">
                <img src={item.image} alt={item.title} />
                <div className="item-overlay">
                  <div className="item-details">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="item-price">{item.price}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-cta text-center fade-in">
          <p>Interested in commissioning a custom piece?</p>
          <a href="#contact" className="btn">Get in Touch</a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

