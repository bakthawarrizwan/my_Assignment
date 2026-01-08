function Features() {
  return (
    <section className="features">
      <h2 className="section-title">Why Our Coffee?</h2>

      <div className="features-container">
        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
            alt="beans"
          />
          <h3>Premium Beans</h3>
          <p>Carefully selected from the best farms</p>
        </div>

        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1509785307050-d4066910ec1e"
            alt="brew"
          />
          <h3>Perfect Brew</h3>
          <p>Balanced flavor in every cup</p>
        </div>

        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
            alt="cup"
          />
          <h3>Fresh Taste</h3>
          <p>Roasted daily for freshness</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
