import './PopularChoice.css';

function PopularChoice() {
  return (
    <section className="popular-choice">
      <h2>Popular Choice</h2>
      <p>Bingung mau pesan apa? Coba dulu yang populer.</p>
      <div className="card-container">
        {/* Kartu Produk 1 */}
        <div className="product-card">
          <div className="card-badge limited">Limited Time</div>
          <img src="/mie-lendir.jpg" alt="Mie Lendir" />
          <div className="card-content">
            <h3>Mie Lendir</h3>
            <p className="restaurant-name">Warung Makan Nikmat</p>
            <p className="price">Rp90.000</p>
            <div className="rating">
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>☆</span>
            </div>
            <button className="order-button">Pesan</button>
          </div>
        </div>
        {/* Kartu Produk 2 */}
        <div className="product-card">
          <div className="card-badge best-seller">Best Seller</div>
          <img src="/mie-lendir.jpg" alt="Mie Lendir" />
          <div className="card-content">
            <h3>Mie Lendir</h3>
            <p className="restaurant-name">Warung Makan Nikmat</p>
            <p className="price">Rp90.000</p>
            <div className="rating">
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>☆</span>
            </div>
            <button className="order-button">Pesan</button>
          </div>
        </div>
        {/* Kartu Produk 3 */}
        <div className="product-card">
          <div className="card-badge new-arrival">New Arrival</div>
          <img src="/mie-lendir.jpg" alt="Mie Lendir" />
          <div className="card-content">
            <h3>Mie Lendir</h3>
            <p className="restaurant-name">Warung Makan Nikmat</p>
            <p className="price">Rp90.000</p>
            <div className="rating">
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>☆</span>
            </div>
            <button className="order-button">Pesan</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PopularChoice;