import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Header(){
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("mini_inventory_user"));

  const logout = () => {
    localStorage.removeItem("mini_inventory_user");
    navigate("/login");
  };

  return (
    <header style={{ padding: 12, borderBottom: "1px solid #ccc", display:"flex", justifyContent:"space-between" }}>
      <div>
        <Link to="/products">Mini Inventory</Link>
      </div>
      <div>
        {user ? (
          <>
            <span style={{ marginRight: 10 }}>{user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
