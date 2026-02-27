import { useState } from "react";

function Categories() {
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const handleSelectChange = (e) => {
    setCategory(e.target.value);
  };

  const handleInputChange = (e) => {
    setCategory(e.target.value); // allow typing in input field too
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.trim()) {
      setError("Category name is required");
      return;
    }

    alert(`Category Added: ${category}`);

    setCategory(""); // reset both input and select
    setError("");
  };

  return (
    <div>
      <h2>Categories Page</h2>
      <br></br>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Select Category: </label>
          <select name="category" value={category} onChange={handleSelectChange}>
            <option value="">Choose the category</option>
            <option value="Food">Food</option>
            <option value="Electronics">Electronics</option>
            <option value="Books">Books</option>
            <option value="Medical">Medical</option>
            <option value="Clothing">Clothing</option>
            <option value="Personal Hygiene">Personal hygiene</option>
            <option value="Homemade Stuff">Homemade stuff</option>
          </select>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" style={{ marginTop: "10px" }}>Add Category</button>
        <br></br>
        <br></br>
       <h4>Categories Page Loaded</h4>

      </form>
    </div>
  );
}

export default Categories;