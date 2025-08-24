import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ProductRead = () => {
  const { id } = useParams();
  const navi = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [id]);

  if (!product) {
    return (
      <p style={{ textAlign: "center", marginTop: "100px" }}>Loading...</p>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={product.image} alt={product.title} style={styles.image} />

        <div style={styles.details}>
          <h2 style={styles.title}>{product.title}</h2>
          <p style={styles.category}>Category: {product.category}</p>
          <p style={styles.price}>${product.price}</p>
          <p style={styles.description}>{product.description}</p>
        </div>
      </div>

      <button style={styles.button} onClick={() => navi("/")}>
        ⬅ Back
      </button>
    </div>
  );
};

const styles = {
  container: {
    marginTop: "80px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  card: {
    display: "flex",
    gap: "20px",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    maxWidth: "800px",
    width: "100%",
  },
  image: {
    width: "250px",
    height: "250px",
    objectFit: "contain",
    borderRadius: "8px",
    border: "1px solid #eee",
    background: "#fafafa",
  },
  details: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#333",
  },
  category: {
    fontSize: "14px",
    fontStyle: "italic",
    color: "#777",
    marginBottom: "10px",
  },
  price: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#0068FF",
    marginBottom: "15px",
  },
  description: {
    fontSize: "15px",
    lineHeight: "1.5",
    color: "#444",
  },
  button: {
    marginTop: "25px",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#0068FF",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default ProductRead;
