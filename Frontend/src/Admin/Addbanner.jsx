import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AddBanner({ title, endpoint }) {
  const [data, setData] = useState({ url: "" });

  const handleChange = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:8080/${endpoint}`, data);
      toast.success(`${title} added!`);
      setData({ url: "" });
    } catch (error) {
      toast.error(error.response?.data?.error || `Failed to add ${title}`);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Add {title}</h2>
          <p>Add a new banner image</p>
        </div>
      </div>

      <div className="form-card">
        <h3>➕ New {title}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                name="url"
                placeholder="https://example.com/image.jpg"
                value={data.url}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              Save Banner
            </button>
          </div>

          {data.url && (
            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 8, fontWeight: 600 }}>PREVIEW</p>
              <img
                key={data.url}
                src={data.url}
                alt="preview"
                style={{ width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: 12, border: "1px solid #e5e7eb" }}
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>
          )}
        </form>
      </div>
    </>
  );
}

export default AddBanner;
