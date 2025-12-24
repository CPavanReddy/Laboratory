import { Routes, Route, Navigate } from "react-router-dom";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminTests from "./pages/admin/AdminTests";
import AdminPackages from "./pages/admin/AdminPackages";
import AdminHomeCollections from "./pages/admin/AdminHomeCollections";
import AdminContacts from "./pages/admin/AdminContacts";
import AdminEnquiries from "./pages/admin/AdminEnquiries";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminCategories from "./pages/admin/AdminCategories";

export default function App() {
  return (
    <Routes>
       <Route path="/" element={<Navigate to="/admin/login" />} />

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="tests" element={<AdminTests />} />
        <Route path="packages" element={<AdminPackages />} />
        <Route path="home-collection" element={<AdminHomeCollections />} />
        <Route path="contacts" element={<AdminContacts />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="categories" element={<AdminCategories />} />

      </Route>
      <Route path="*" element={<Navigate to="/admin/login" />} />
    </Routes>
  );
}
