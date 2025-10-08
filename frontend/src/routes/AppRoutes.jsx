import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Auth from "../components/Auth";
import Classroom from "../components/Classroom";
import { useAuth } from "../context/AuthContext";

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) return <h1>loading...</h1>;

  return (
    <Routes>
      <Route path="/google" element={<Auth />} />
      <Route
        path="/classroom"
        element={user ? <Classroom /> : <Navigate to="/google" />}
      />
      <Route path="/" element={<Navigate to="/classroom" />} />
    </Routes>
  );
};

export default AppRoutes;
