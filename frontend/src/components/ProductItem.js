import React, { useState } from "react";

function ProductItem({ product, onUpdate, onDelete }) {
  const [inStock, setInStock] = useState(product.inStock);

  const toggleStock = () => {
    setInStock(!inStock);
    onUpdate(product._id, { ...product, inStock: !inStock });
  };

  return (
    <li>
      {product.name} - ${product.price} ({inStock ? "In Stock" : "Out of Stock"})
      <button onClick={toggleStock}>Toggle Stock</button>
      <button onClick={() => onDelete(product._id)}>Delete</button>
    </li>
  );
}

export default ProductItem;
