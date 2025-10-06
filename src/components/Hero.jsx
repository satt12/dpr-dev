import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>DAPOER KEPULAUAN RIAU</h1>
        <p>Explore, Eat, Experience Kepulauan Riau! Dapoer Kepulauan Riau menyajikan pesona dan kekayaan kuliner khas Kepri yang penuh cita rasa dan cerita.</p>
        <div className="search-bar">
          <input type="text" placeholder="Cari masakan, rumah makan..." />
          <button>Search</button>
        </div>
      </div>
      <div className="hero-image">
        <img src="/hero-image.jpg" alt="Pemandangan Pulau" />
      </div>
    </section>
  );
}

export default Hero;