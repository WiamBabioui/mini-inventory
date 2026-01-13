import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createProduct, updateProduct, getProductById } from "../services/productsService";

export default function ProductFormPage(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", category:"", quantity:0, minQuantity:0, location:"" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if(id){
      setLoading(true);
      getProductById(id).then(p => {
        if(p) setForm({ name: p.name, category: p.category, quantity: p.quantity, minQuantity: p.minQuantity, location: p.location });
        setLoading(false);
      });
    }
  }, [id]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === "quantity" || name === "minQuantity" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(id){
      await updateProduct(id, form);
    } else {
      await createProduct(form);
    }
    navigate("/products");
  };

  if(loading) return <div>Chargement...</div>;

  return (
    <div>
      <h1>{id ? "Edit Product" : "New Product"}</h1>
      <br></br>
      <form className="form" onSubmit={handleSubmit}>
  <div className="form-row">
    <label>Name</label>
    <input name="name" value={form.name} onChange={handleChange} />
  </div>

  <div className="form-row">
    <label>Category</label>
    <input name="category" value={form.category} onChange={handleChange} />
  </div>

  <div className="form-row">
    <label>Quantity</label>
    <input type="number" name="quantity" value={form.quantity} onChange={handleChange} />
  </div>

  <div className="form-row">
    <label>Min Quantity</label>
    <input type="number" name="minQuantity" value={form.minQuantity} onChange={handleChange} />
  </div>

  <div className="form-row">
    <label>Location</label>
    <input name="location" value={form.location} onChange={handleChange} />
  </div>

  <button type="submit">Enregistrer</button>
</form>

    </div>
  );
}
