// src/components/Navbar.jsx

import './Navbar.css'; // File CSS khusus untuk Navbar

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <a href="#">DPR</a>
      </div>
      <div className="navbar-links">
        <a href="#">Beranda</a>
        <a href="#">Jelajahi Kuliner</a>
      </div>
      <div className="navbar-auth">
        <a href="#" className="login-btn">Login</a>
        <a href="#" className="register-btn">Register</a>
      </div>
    </nav>
  );
}

export default Navbar;