import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./ProductHome.css";

const ProductHome = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);

        // Extract unique categories for filter dropdown
        const uniqueCategories = [
          "all",
          ...new Set(response.data.map((item) => item.category)),
        ];
        setCategories(uniqueCategories);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  const viewHandler = (product) => {
    navigate(`/read/${product.id}`);
  };

  const editHandler = (product) => {
    navigate(`/update/${product.id}`);
  };

  const deleteHandler = (product) => {
    axios
      .delete(`https://fakestoreapi.com/products/${product.id}`)
      .then(() => {
        setProducts((prev) => prev.filter((item) => item.id !== product.id));
        alert("✅ Product deleted successfully!");
      })
      .catch((error) => {
        console.error("Error deleting product:", error);
        alert("❌ Failed to delete product");
      });
  };

  // 🔍 Apply search + filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <center>
        <h1>User Added Data</h1>
      </center>
      <div className="button-container">
        <Link to="/create" className="btn btn-add">
          ➕ Add New Data
        </Link>
      </div>

      {/* 🔍 Search + Filter */}
      <div className="search-filter-container">
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          className="filter-dropdown"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <div className="all-products-container">
        <h1 className="page-title">🛍️ Explore Our Products</h1>
        <div className="product-list">
          {
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.title} />
                <h2>{product.title}</h2>
                <p className="product-desc">
                  {product.description.substring(0, 80)}...
                </p>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button
                  className="view-btn"
                  onClick={() => viewHandler(product)}
                >
                  🔍 View Details
                </button>
                <button
                  onClick={() => editHandler(product)}
                  className="view-btn-edit"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => deleteHandler(product)}
                  className="view-btn-delete"
                >
                  🗑️ Delete
                </button>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default ProductHome;
