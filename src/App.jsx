
import './App.css'

function App() {
  return (
    <div className="website">

      <nav className="navbar">
        <h2>ShopEase.</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#collections" className="nav-button">Shop Now</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">THE ART OF TRADITION</p>
          <h1>Elegance Woven<br />In Every Saree.</h1>
          <p>Discover beautiful sarees that celebrate tradition, grace and timeless beauty.</p>
          <a href="#collections" className="shop-btn">Explore Collection →</a>
        </div>
      </section>

      <section className="collections" id="collections">
        <p className="section-tag">OUR COLLECTIONS</p>
        <h2>Explore Our Sarees</h2>
        <p className="section-description">Find the perfect saree for every beautiful occasion.</p>

        <div className="products">

          <div className="product">
            <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600" alt="Silk Saree" />
            <h3>Silk Sarees</h3>
            <p>Starting from ₹1,499</p>
            <a href="#offers">Discover More →</a>
          </div>

          <div className="product">
            <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600" alt="Cotton Saree" />
            <h3>Cotton Sarees</h3>
            <p>Starting from ₹799</p>
            <a href="#offers">Discover More →</a>
          </div>

          <div className="product">
            <img src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600" alt="Bridal Saree" />
            <h3>Bridal Sarees</h3>
            <p>Starting from ₹2,999</p>
            <a href="#offers">Discover More →</a>
          </div>

        </div>
      </section>

      <section className="offers" id="offers">
        <p>LIMITED TIME OFFER</p>
        <h2>Celebrate Every Occasion With Elegance</h2>
        <p>Discover your favourite traditional collection.</p>
        <a href="#collections">Shop Collection</a>
      </section>

      <footer id="contact">
        <h2>ShopEase.</h2>
        <p>Tradition • Elegance • Beauty</p>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
