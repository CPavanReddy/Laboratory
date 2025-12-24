import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login", { replace: true });
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded ${
      isActive
        ? "bg-blue-900 text-white"
        : "text-blue-100 hover:bg-blue-800"
    }`;

  return (
    <div className="min-h-screen flex bg-gray-100">
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed md:static z-50 w-64 bg-blue-700 text-white p-6
        transform transition-transform
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <nav className="space-y-2">
          <NavLink to="/admin/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/admin/categories"className={linkClass}>Categories</NavLink>
          <NavLink to="/admin/tests" className={linkClass}>Tests</NavLink>
          <NavLink to="/admin/packages" className={linkClass}>Packages</NavLink>
          <NavLink to="/admin/home-collection" className={linkClass}>Home Collection</NavLink>
          <NavLink to="/admin/contacts" className={linkClass}>Contacts</NavLink>
          <NavLink to="/admin/enquiries" className={linkClass}>Enquiries</NavLink>
          <NavLink to="/admin/settings" className={linkClass}>Settings</NavLink>
        </nav>

        <button
          onClick={logout}
          className="mt-10 w-full bg-red-600 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="md:hidden bg-white shadow p-4 flex items-center">
          <button onClick={() => setOpen(true)} className="text-2xl">☰</button>
          <h1 className="ml-4 font-semibold">Admin Panel</h1>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
