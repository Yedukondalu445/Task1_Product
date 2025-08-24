import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import './ProductUpdate.css'


const ProductUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setFormData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

  
    axios
      .put(`https://fakestoreapi.com/products/${id}`, formData)
      .then((res) => {
        console.log("Updated data:", res.data);
        alert("✅ Product updated successfully! (simulation only)");

        setFormData(res.data);
        navigate("/"); 
      })
      .catch((err) => {
        console.error("Error updating product:", err);
        alert("❌ Failed to update product");
      });
  };

  if (loading) return (
    <center>
      <p>Loading product...</p>;
    </center>
  );

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2 className="title">✏️ Update Product</h2>

        <div className="formGroup">
          <label className="label">Title</label>
          <input
            className="input"
            name="title"
            value={formData.title || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Price ($)</label>
          <input
            className="input"
            name="price"
            type="number"
            step="0.01"
            value={formData.price || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Description</label>
          <textarea
            className="textarea"
            name="description"
            value={formData.description || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Category</label>
          <input
            className="input"
            name="category"
            value={formData.category || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Image URL</label>
          <input
            className="input"
            name="image"
            type="url"
            value={formData.image || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="buttonGroup">
          <button
            type="button"
            className="backBtn"
            onClick={() => navigate("/")}
          >
            ⬅ Back
          </button>
          <button type="submit" className="submitBtn">
            ✅ Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductUpdate;
