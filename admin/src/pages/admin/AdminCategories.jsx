import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState("Active");


  const fetchCategories = async () => {
    try {
      const res = await api.get("/admin/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/admin/categories/${editingId}`, {
          name,
          status,
        });
        alert("Category updated");
      } else {
        await api.post("/admin/categories", {
          name,
          status,
        });
        alert("Category added");
      }

      setName("");
      setStatus("Active");
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      alert("Something went wrong");
    }
  };


  const handleEdit = (cat) => {
    setName(cat.name);
    setStatus(cat.status);
    setEditingId(cat._id);
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      await api.delete(`/admin/categories/${id}`);
      fetchCategories();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow max-w-md mb-6"
      >
        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border p-2 mb-2"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border p-2 mb-3"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {editingId ? "Update Category" : "Add Category"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setName("");
              setStatus("Active");
              setEditingId(null);
            }}
            className="ml-3 text-gray-600"
          >
            Cancel
          </button>
        )}
      </form>
      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 text-left">Name</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((c) => (
            <tr key={c._id} className="border-t">
              <td className="p-2">{c.name}</td>
              <td className="p-2">{c.status}</td>
              <td className="p-2 space-x-2">
                <button
                  onClick={() => handleEdit(c)}
                  className="text-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(c._id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {categories.length === 0 && (
            <tr>
              <td colSpan="3" className="p-4 text-center text-gray-500">
                No categories found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
