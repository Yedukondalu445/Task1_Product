import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductHome from "./ProductHome";
import ProductRead from './ProductRead';
import ProductCreate from './ProductCreate';
import ProductUpdate from './ProductUpdate'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductHome />} />
        <Route path="/create" element={<ProductCreate />} />
        <Route path="/read/:id" element={<ProductRead />} />
        <Route path="update/:id" element={<ProductUpdate />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
