import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Banner() {
  const [list, setList] = useState([]);
  const nav = useNavigate();

  const fetchBanner = async () => {
    const res = await axios.get("http://localhost:8080/Dashboard");
    setList(res.data.data);
  };

  useEffect(() => { 
    fetchBanner(); 
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8080/delete/${id}`);
    toast.success("Banner deleted!");
    fetchBanner();
  };

  return (
    <>
      <div className="page-header">
        <button className="btn-primary" onClick={() => nav("/admin/banner/add")}>
          + Add Banner
        </button>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Preview</th>
              <th>Image URL</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.length === 0 ? (
              <tr>
                <td colSpan="4">
                  <div className="empty-state">
                    <p>No banners found. Add one!</p>
                  </div>
                </td>
              </tr>
            ) : (
              list.map((item, index) => (
                <tr key={item._id}>
                  <td className="sn-cell">{index + 1}</td>
                  <td>
                    <img src={item.url} alt="banner" className="table-img" />
                  </td>
                  <td style={{ maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#6b7280", fontSize: 13 }}>
                    {item.url}
                  </td>
                  <td>
                    <div className="action-group">
                      <button className="btn-edit" onClick={() => nav("/admin/banner/add", { state: item })}>
                        ✏️ Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(item._id)}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Banner;
