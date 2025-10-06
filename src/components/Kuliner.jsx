import './Kuliner.css';

function Kuliner() {
  // Data contoh, nantinya bisa didapat dari database
  const foodItems = [
    { name: 'Mie Tarempa', image: '/mie-tarempa.jpg' },
    { name: 'Luti Gendang', image: '/luti-gendang.jpg' },
    { name: 'Gonggong', image: '/gonggong.jpg' },
    { name: 'Otak-otak', image: '/otak-otak.jpg' },
    { name: 'Sop Ikan Batam', image: '/sop-ikan.jpg' },
    { name: 'Nasi Dagang', image: '/nasi-dagang.jpg' }
  ];

  return (
    <section className="kuliner-section">
      <div className="kuliner-header">
        <h2>Kuliner Kepulauan Riau</h2>
        <button className="view-all-btn">View All</button>
      </div>
      <div className="kuliner-gallery">
        {foodItems.map((item, index) => (
          <div key={index} className="kuliner-item">
            <img src={item.image} alt={item.name} />
            <div className="item-name">{item.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Kuliner;