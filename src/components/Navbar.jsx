import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { toggleTheme, theme } = useContext(ThemeContext);

  return (
    <div className="navbar">
      <h2>My Store</h2>

      <div className="nav-buttons">
        <Link to="/">
          <button>Products</button>
        </Link>

        <Link to="/categories">
          <button>Categories</button>
        </Link>
       <button onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </div>
  );
}

export default Navbar;