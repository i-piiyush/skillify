import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Auth from "../components/Auth";

import { useAuth } from "../context/AuthContext";
import Home from "../pages/Home";
import Domain from "../pages/Domain";
import Level from "../pages/Level";
import LearningPreferences from "../pages/LearningPreffrences";

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) return <h1>loading...</h1>;

  return (
    <Routes>
      <Route path="/google" element={<Auth />} />
      <Route path="/learningPreffrences" element={<LearningPreferences />} />

      <Route
        index
        path="/"
        element={user ? <Home /> : <Navigate to="/google" />}
      />
      <Route
        path="/domain"
        element={user ? <Domain /> : <Navigate to="/google" />}
      />
      <Route
        path="/level"
        element={user ? <Level /> : <Navigate to="/google" />}
      />
    </Routes>
  );
};

export default AppRoutes;
