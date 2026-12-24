import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const emptyServices = {image: "", dicription: "" };

const fields = [
  { name: "image", label: "Image URL", placeholder: "https://example.com/image.jpg" },
  { name: "discription", label: "Discription", placeholder: "Enter Discription" },
];

function Services() {
  const [SerData, setSerData] = useState(emptyServices);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSerData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/add-services", SerData);
      toast.success("Srvices added successfully!");
      setSerData(emptyServices);
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to add Services");
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Add Services</h2>
          <p>Add a new Services</p>
        </div>
      </div>

      <div className="form-card">
        <h3>➕ New Services</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map((field) => (
              <div className="form-group" key={field.name}>
                <label>{field.label}</label>
                <input
                  type="text"
                  name={field.name}
                  placeholder={field.placeholder}
                  value={SerData[field.name]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
            <button type="submit" className="btn-primary">
              Add Services
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Services;
