function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <h2>
          Urban<span>Home</span>
        </h2>
      </div>

      <ul className="navbar-links">
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#departamentos">Departamentos</a></li>
        <li><a href="#hoteles">Hoteles</a></li>
      </ul>

    </nav>
  );
}

export default Navbar;