function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h1>Fresh Coffee, Every Morning</h1>
          <p>Handcrafted coffee made from premium roasted beans</p>
          <button>Order Now</button>
        </div>

        <img
          src="https://images.pexels.com/photos/1749303/pexels-photo-1749303.jpeg"
          alt="coffee"
          className="hero-img"
        />
      </div>
    </section>
  );
}

export default Hero;
