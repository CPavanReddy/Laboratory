import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminTests() {
  const [tests, setTests] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    status: "Active",
  });


  const fetchCategories = async () => {
    try {
      const res = await api.get("/admin/categories/public/active");
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  };

  const fetchTests = async () => {
    try {
      const res = await api.get("/admin/tests");
      setTests(res.data);
    } catch (err) {
      console.error("Failed to fetch tests", err);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchTests();
  }, []);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      name: "",
      price: "",
      category: "",
      description: "",
      status: "Active",
    });
    setEditingId(null);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/admin/tests/${editingId}`, form);
        alert("Test updated");
      } else {
        await api.post("/admin/tests", form);
        alert("Test added");
      }

      resetForm();
      fetchTests();
    } catch (err) {
      console.error("Save failed", err);
      alert("Something went wrong");
    }
  };


  const handleEdit = (test) => {
    setForm({
      name: test.name,
      price: test.price,
      category: test.category?._id || "",
      description: test.description || "",
      status: test.status,
    });
    setEditingId(test._id);
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Delete this test?")) return;

    try {
      await api.delete(`/admin/tests/${id}`);
      fetchTests();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Tests</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow max-w-xl mb-6"
      >
        <input
          name="name"
          placeholder="Test Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-2 mb-2"
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="w-full border p-2 mb-2"
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border p-2 mb-2"
          required
        >
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        <textarea
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
          className="w-full border p-2 mb-2"
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border p-2 mb-3"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {editingId ? "Update Test" : "Add Test"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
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
            <th className="p-2">Price</th>
            <th className="p-2">Category</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tests.map((t) => (
            <tr key={t._id} className="border-t">
              <td className="p-2">{t.name}</td>
              <td className="p-2">₹{t.price}</td>
              <td className="p-2">{t.category?.name}</td>
              <td className="p-2">{t.status}</td>
              <td className="p-2 space-x-2">
                <button
                  onClick={() => handleEdit(t)}
                  className="text-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(t._id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {tests.length === 0 && (
            <tr>
              <td colSpan="5" className="p-4 text-center text-gray-500">
                No tests found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
