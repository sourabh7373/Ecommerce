import React, { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "./api/api";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";

function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleAdd = async (product) => { await addProduct(product); fetchProducts(); };
  const handleUpdate = async (id, product) => { await updateProduct(id, product); fetchProducts(); };
  const handleDelete = async (id) => { await deleteProduct(id); fetchProducts(); };

  return (
    <div style={{ padding: "20px" }}>
      <h1>E-Commerce Store</h1>
      <AddProduct onAdd={handleAdd} />
      <ProductList products={products} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  );
}

export default App;
