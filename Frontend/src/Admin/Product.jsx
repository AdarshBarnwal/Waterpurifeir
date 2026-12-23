import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Product() {
  const [prodData, setProdData] = useState({ name: "", price: "", image: "", category: "" });
  const [prodList, setProdList] = useState([]);
  const [catList, setCatList] = useState([]);

  const handleChange = (e) => {
    setProdData({ ...prodData, [e.target.name]: e.target.value });
  };

  const fetchProduct = async () => {
    try {
      const res = await axios.get("http://localhost:8080/get-product");
      setProdList(res.data.data);
    } catch (error) {
      console.log("Product fetch error:", error);
    }
  };

  const fetchCategory = async () => {
    try {
      const res = await axios.get("http://localhost:8080/get-category");
      setCatList(res.data.data);
    } catch (error) {
      console.log("Category fetch error:", error);
    }
  };

  useEffect(() => {
    fetchProduct();
    fetchCategory();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/add-product", {
        ...prodData,
        price: Number(prodData.price),
      });
      toast.success("Product added!");
      setProdData({ name: "", price: "", image: "", category: "" });
      fetchProduct();
    } catch (error) {
      console.log("Add product error:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/delete-product/${id}`);
      toast.success("Product deleted!");
      fetchProduct();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Manage Products</h2>
          <p>{prodList.length} product(s) total</p>
        </div>
      </div>

      {/* Add Form */}
      <div className="form-card">
        <h3>➕ Add New Product</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Product Name</label>
              <input
                name="name"
                placeholder="e.g. iPhone 15"
                value={prodData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Price (₹)</label>
              <input
                name="price"
                type="number"
                placeholder="e.g. 49999"
                value={prodData.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input
                name="image"
                placeholder="https://example.com/image.jpg"
                value={prodData.image}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={prodData.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                {catList?.map((cat) => (
                  <option key={cat._id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary">Add Product</button>
          </div>
        </form>
      </div>

      {/* Products Table */}
      {prodList.length === 0 ? (
        <div className="empty-state"><p>No products yet. Add one above!</p></div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {prodList.map((item, index) => (
                <tr key={item._id}>
                  <td className="sn-cell">{index + 1}</td>
                  <td>
                    <img src={item.image} alt={item.name} className="table-thumb" />
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td style={{ fontWeight: 700, color: "#4f46e5" }}>₹{item.price}</td>
                  <td><span className="badge">{item.category}</span></td>
                  <td>
                    <div className="action-group">
                      <button className="btn-delete" onClick={() => handleDelete(item._id)}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default Product;
