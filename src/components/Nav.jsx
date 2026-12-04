
function Navbar({ darkMode, toggleTheme }) {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        mary.balla <span>✿</span>
      </a>

      <div className="nav-right">
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className={`theme-toggle ${darkMode ? "dark" : "light"}`}
          onClick={toggleTheme}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Light mode" : "Dark mode"}
        >
        <span className="theme-icon sun">☀</span>
        <span className="theme-icon moon">☾</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
