import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute(){
  const user = localStorage.getItem("mini_inventory_user");
  if(!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}
