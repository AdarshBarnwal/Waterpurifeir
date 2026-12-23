import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Category_card() {
  const [data, setData] = useState({ url: "" });
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const fetchCategoryCard = async () => {
    try {
      const res = await axios.get("http://localhost:8080/get-category-card");
      setList(res.data.Adarsh || []);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  useEffect(() => { fetchCategoryCard(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:8080/update-category-card/${editId}`, data);
        toast.success("Card updated!");
        setEditId(null);
      } else {
        await axios.post("http://localhost:8080/add-category-card", data);
        toast.success("Card added!");
      }
      setData({ url: "" });
      fetchCategoryCard();
    } catch (error) {
      console.log("Submit Error:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/delete-category-card/${id}`);
      toast.success("Card deleted!");
      fetchCategoryCard();
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  const handleEdit = (item) => {
    setData({ url: item.url });
    setEditId(item._id);
  };

  const handleCancel = () => {
    setData({ url: "" });
    setEditId(null);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Manage Category Cards</h2>
          <p>{list.length} card(s) total</p>
        </div>
      </div>
      
      <div className="form-card">
        <h3>{editId ? "✏️ Edit Card" : "➕ Add New Card"}</h3>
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
              {editId ? "Update Card" : "Add Card"}
            </button>
            {editId && (
              <button type="button" className="btn-back" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Cards Grid */}
      {list.length === 0 ? (
        <div className="empty-state"><p>No category cards yet. Add one above!</p></div>
      ) : (
        <div className="grid-card-list">
          {list.map((item) => (
            <div key={item._id} className="grid-card">
              <img src={item.url} alt="category card" className="grid-card-img" />
              <div className="grid-card-body">
                <div className="grid-card-actions">
                  <button className="btn-edit" onClick={() => handleEdit(item)}>✏️ Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(item._id)}>🗑️ Del</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default Category_card;
