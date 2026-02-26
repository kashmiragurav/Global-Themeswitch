import { useState } from "react";

function Products() {
  const [product, setProduct] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!product.trim()) {
      setError("Product name is required");
      return;
    }

    alert(`Product Added: ${product}`);

    setProduct("");
    setError("");
  };

  return (
    <div>
      <h2>Products Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Product Name"
          value={product}
          onChange={(e) => {
            setProduct(e.target.value);
            setError("");
          }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default Products;