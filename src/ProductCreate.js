import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ProductCreate.css"; 

const ProductCreate = () => {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });

  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...formData, price: parseFloat(formData.price) };

    axios
      .post("https://fakestoreapi.com/products", payload)
      .then((res) => {
        alert("✅ Product created successfully!");
        console.log("Response:", res.data);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error creating product:", error);
        alert("❌ Failed to create product");
      });
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h2 className="title">🛍️ Create New Product</h2>

        <div className="formGroup">
          <label className="label">Title</label>
          <input
            className="input"
            type="text"
            name="title"
            placeholder="Enter product title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Price ($)</label>
          <input
            className="input"
            type="number"
            step="0.01"
            name="price"
            placeholder="Enter price"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Description</label>
          <textarea
            className="textarea"
            name="description"
            placeholder="Write a short description..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Image URL</label>
          <input
            className="input"
            type="url"
            name="image"
            placeholder="Enter image link"
            value={formData.image}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label className="label">Category</label>
          <input
            className="input"
            type="text"
            name="category"
            placeholder="Enter category (e.g. electronics)"
            value={formData.category}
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
            ✅ Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductCreate;
