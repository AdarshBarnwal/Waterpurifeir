import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

// Field names match Models/Category.js
const emptyCategory = { name: "", discription: "", image: "", capacity: "" };

const fields = [
  { name: "image", label: "Image URL", placeholder: "https://example.com/image.jpg" },
  { name: "capacity", label: "Capacity", placeholder: "Enter capacity" },
];

function Category() {
  const [catData, setCatData] = useState(emptyCategory);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCatData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/add-category", catData);
      toast.success("Category added successfully!");
      setCatData(emptyCategory);
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to add category");
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Add Category</h2>
          <p>Add a new category</p>
        </div>
      </div>

      <div className="form-card">
        <h3>➕ New Category</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map((field) => (
              <div className="form-group" key={field.name}>
                <label>{field.label}</label>
                <input
                  type="text"
                  name={field.name}
                  placeholder={field.placeholder}
                  value={catData[field.name]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
            <button type="submit" className="btn-primary">
              Add Category
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Category;
