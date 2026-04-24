import React, { useEffect, useState } from 'react';
import './pages.css';

const defaultSlides = [
  {
    src: '/clothingImage.png',
    title: 'Fresh Arrivals',
    subtitle: 'Discover the latest clothing collection for every season.'
  },
  {
    src: '/clothingImage.png',
    title: 'Style for Everyone',
    subtitle: 'Premium fashion for Men, Women, and Kids in one place.'
  },
  {
    src: '/clothingImage.png',
    title: 'Comfort Meets Design',
    subtitle: 'Shop trendy outfits made for day-to-day comfort.'
  }
];

function Home() {
  const [slides, setSlides] = useState(defaultSlides);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        const fetchedSlides = data.slice(0, 3).map((product) => ({
          src: product.image,
          title: product.title,
          subtitle:
            product.category === "men's clothing"
              ? 'Explore the latest men’s fashion'
              : product.category === "women's clothing"
              ? 'Discover stylish women’s wear'
              : 'Shop our trending collection'
        }));

        if (fetchedSlides.length === 3) {
          setSlides(fetchedSlides);
        }
      })
      .catch(() => {
        // Keep default slides if the API call fails.
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="page-container">
      <section className="banner-section">
        <div className="banner-slider">
          <div className="slides" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {slides.map((slide, index) => (
              <div className="slide" key={index}>
                <img className="slide-image" src={slide.src} alt={slide.title} />
                <div className="slide-overlay">
                  <h2 className="slide-title">{slide.title}</h2>
                  <p className="slide-subtitle">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="banner-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="hero">
        <h1>Welcome to Our Clothing Store</h1>
        <p>Discover our collection of premium clothing</p>
        <button className="cta-button">Shop Now</button>
      </section>
      
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          <p>Loading products...</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
