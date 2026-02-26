import { useState } from "react";

function Categories() {
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.trim()) {
      setError("Category name is required");
      return;
    }

    alert(`Category Added: ${category}`);

    setCategory("");
    setError("");
  };

  return (
    <div>
      <h2>Categories Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Category Name"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setError("");
          }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Add Category</button>
      </form>
    </div>
  );
}

export default Categories;