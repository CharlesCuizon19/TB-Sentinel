import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./views/auth/login";
import Dashboard from "./views/pages/Dashboard";
import Layout from "./views/components/Layout.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
