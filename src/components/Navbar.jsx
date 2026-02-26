import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { PageContext } from "../context/PageContext";

function Navbar() {
  const { toggleTheme, theme } = useContext(ThemeContext);
  const { setPage } = useContext(PageContext);

  return (
    <div className="navbar">
      <h2>My Store</h2>

      <div className="nav-buttons">
        <button onClick={() => setPage("products")}>
          Products
        </button>

        <button onClick={() => setPage("categories")}>
          Categories
        </button>

        <button onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </div>
  );
}

export default Navbar;