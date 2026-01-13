import React from "react";
import { Link } from "react-router-dom";

export default function ProductRow({ product, onDelete }){
  const low = Number(product.quantity) < Number(product.minQuantity);
  return (
    <tr>
      <td>{product.name}</td>
      <td>{product.category}</td>
      <td>{product.quantity} {low && <span style={{color:"white", background:"red", padding:"2px 6px", borderRadius:6, marginLeft:6}}>Low</span>}</td>
      <td>{product.minQuantity}</td>
      <td>{product.location}</td>
      <td>
        <Link to={`/products/${product.id}/edit`} style={{marginRight:8}}>Edit</Link>
        <button onClick={() => onDelete(product.id)}>Delete</button>
      </td>
    </tr>
  );
}
