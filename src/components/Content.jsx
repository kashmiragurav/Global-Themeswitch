import { useContext } from "react";
import { PageContext } from "../context/PageContext";
import Products from "./Products";
import Categories from "./Categories";

function Content() {
  const { page } = useContext(PageContext);

  return (
    <div className="content">
      {page === "products" && <Products />}
      {page === "categories" && <Categories />}
    </div>
  );
}

export default Content;