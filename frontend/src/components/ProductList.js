import React from "react";
import ProductItem from "./ProductItem";

function ProductList({ products, onUpdate, onDelete }) {
  return (
    <ul>
      {products.map(p => (
        <ProductItem key={p._id} product={p} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default ProductList;
