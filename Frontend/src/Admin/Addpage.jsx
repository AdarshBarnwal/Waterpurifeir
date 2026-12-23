import axios from "axios";
import { useEffect, useState } from "react";
import "./Pages.css";

function Pages() {
  const [cat, setCat] = useState([]);

  const fetchPages = async () => {
    try {
      const res = await axios.get("http://localhost:8080/get-page");

      setCat(res.data.Adarsh);
    } catch (error) {
      console.log("Fetch category error:", error);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  return (
    <div className="container">
      <h1 className="main-heading">Pages Data</h1>

      {cat?.map((item) => (
        <div key={item._id} className="page-card">
          <h2 className="page-title">{item.name}</h2>

          <p className="slug">
            <b>Slug:</b> {item.slug}
          </p>

          {/* subtitles */}
          <div>
            <h3 className="section-title">Subtitles</h3>

            {item.subtitles.map((sub, index) => (
              <div key={index} className="subtitle-box">
                <p>
                  <b>Title:</b> {sub.title}
                </p>

                <p>
                  <b>Slug:</b> {sub.slug}
                </p>
              </div>
            ))}
          </div>

          {/* images */}
          <div>
            <h3 className="section-title">Images</h3>

            <div className="image-container">
              {item.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="page"
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Pages;