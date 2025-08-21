import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./views/auth/login";
import Dashboard from "./views/pages/admin/Dashboard.jsx";
import Layout from "./views/components/Layout.jsx";
import PatientRecord from "./views/pages/admin/PatientRecord.jsx";
import ANNForecast from "./views/pages/admin/ANNForecast.jsx";
import RequestedAccount from "./views/pages/admin/RequestedAccount.jsx";
import Reports from "./views/pages/admin/Reports.jsx";
import UserManagement from "./views/pages/admin/UserManagement.jsx";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/patient-records" element={<PatientRecord />} />
        <Route path="/admin/forecast" element={<ANNForecast />} />
        <Route path="/admin/requests" element={<RequestedAccount />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="/admin/users" element={<UserManagement />} />
      </Route>
    </Routes>
  );
}

export default App;
