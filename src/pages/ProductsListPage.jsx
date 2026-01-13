import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct } from "../services/productsService";
import ProductRow from "../components/ProductRow";

export default function ProductsListPage(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await getProducts();
    setItems(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if(!confirm("Supprimer ce produit ?")) return;
    await deleteProduct(id);
    // mettre à jour la liste localement
    setItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div>
      <h1>Products</h1>
      <Link to="/products/new"><button>Ajouter</button></Link>
      {loading ? <div>Chargement...</div> : (
        <table border="1" cellPadding="6" style={{marginTop:12}}>
          <thead>
            <tr><th>Name</th><th>Category</th><th>Quantity</th><th>Min</th><th>Location</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.length === 0 ? <tr><td colSpan="6">Aucun produit</td></tr> : items.map(p => (
              <ProductRow key={p.id} product={p} onDelete={handleDelete} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
