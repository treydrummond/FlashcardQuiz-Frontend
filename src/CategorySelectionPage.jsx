import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CategorySelectionPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);


  useEffect(() => {
    const apiUrl = "/api/categories";

    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        setCategories(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  //Styling
  return (
    <div>
      <h2 className="section-heading">
      Choose a Category</h2>
      <div className="category-selection-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="category-card">
            <button 
              className="primary-action-button"
              onClick={() => navigate(`/quiz/${cat.id}`)}
            >
              {cat.name}
            </button>
            <p className="category-description-text">{cat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategorySelectionPage;