import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Auth from "../components/Auth";

import LearningPreferences from "../pages/LearningPreffrences";
import ClassRoom from "../pages/ClassRoom";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/google" element={<Auth />} />
      <Route path="/" element={<LearningPreferences />} />
      <Route path="/classroom" element={<ClassRoom />} />
    </Routes>
  );
};

export default AppRoutes;
