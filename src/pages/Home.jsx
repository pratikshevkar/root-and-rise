
import { ArrowRight, Leaf, Sprout, Heart, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">GROW YOUR OWN LITTLE WORLD</span>

          <h1>
            Bring Nature's Beauty
            <br />
            into your <em>Home.</em>
          </h1>

          <p>
            Discover thoughtfully curated gardening kits,
            growing essentials and practical guidance to bring
            more nature into your everyday life.
          </p>

          <Link to="/products" className="primary-button">
            Shop Now <ArrowRight size={18} />
          </Link>

          <div className="hero-note">
            <Leaf size={17} />
            Made for beginners. Loved by plant people.
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200"
            alt="Beautiful home garden"
          />

          <div className="image-label">
            <span>GROW SOMETHING BEAUTIFUL</span>
            <b>One plant at a time.</b>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div>
          <Sprout />
          <span>Beginner friendly</span>
        </div>

        <div>
          <Heart />
          <span>Thoughtfully curated</span>
        </div>

        <div>
          <Truck />
          <span>Delivered to your door</span>
        </div>
      </section>

      {/* Categories */}
      <section className="section" id="categories">
        <div className="section-heading">
          <span className="eyebrow">FIND YOUR GREEN</span>
          <h2>What would you like to grow?</h2>
          <p>Start with what inspires you.</p>
        </div>

        <div className="category-grid">
          <Link to="/products" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700"
              alt="Indoor plants"
            />
            <div>
              <span>01 / GREEN SPACES</span>
              <h3>Indoor Gardening</h3>
              <b>Explore <ArrowRight size={16} /></b>
            </div>
          </Link>

          <Link to="/products" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700"
              alt="Kitchen garden"
            />
            <div>
              <span>02 / GROW YOUR FOOD</span>
              <h3>Kitchen Gardening</h3>
              <b>Explore <ArrowRight size={16} /></b>
            </div>
          </Link>

          <Link to="/products" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=700"
              alt="Plant care"
            />
            <div>
              <span>03 / PLANT WELLNESS</span>
              <h3>Plant Care</h3>
              <b>Explore <ArrowRight size={16} /></b>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section products-section" id="shop">
        <div className="section-heading">
          <span className="eyebrow">ROOT & RISE COLLECTION</span>
          <h2>A good place to begin.</h2>
          <p>Everything you need to get growing.</p>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/products" className="primary-button">
            View All Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="section story" id="about">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1000"
            alt="Plants growing in a garden"
          />
        </div>

        <div className="story-content">
          <span className="eyebrow">A LITTLE ABOUT US</span>
          <h2>Growing should feel simple.</h2>

          <p>
            We believe anyone can grow something beautiful.
            That's why we bring together carefully selected
            gardening essentials and simple guidance to help
            you get started.
          </p>

          <Link to="/about" className="text-link">
            Discover our story <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Gardening Guides */}
      <section className="section guide-banner" id="guides">
        <span className="eyebrow">LEARN AS YOU GROW</span>

        <h2>
          Every plant has a story.
          <br />
          Let's grow yours.
        </h2>

        <p>
          Simple tips and practical guides for your gardening journey.
        </p>

        <Link to="/guides" className="primary-button">
          Explore Guides <ArrowRight size={18} />
        </Link>
      </section>
    </>
  )
}

export default Home
