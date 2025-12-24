import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminPackages() {
  const [packages, setPackages] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    testsIncluded: "",
    price: "",
    bestFor: "",
    status: "Active",
  });

  const fetchPackages = async () => {
    try {
      const res = await api.get("/packages"); 
      setPackages(res.data);
    } catch (err) {
      console.error("Failed to fetch packages", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      testsIncluded: form.testsIncluded
        .split(",")
        .map(t => t.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await api.put(`/packages/${editingId}`, payload);
      } else {
        await api.post("/packages", payload);
      }

      resetForm();
      fetchPackages();
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save package");
    }
  };

  const handleEdit = (pkg) => {
    setEditingId(pkg._id);

    setForm({
      name: pkg.name || "",
      testsIncluded: Array.isArray(pkg.testsIncluded)
        ? pkg.testsIncluded.join(", ")
        : "",
      price: pkg.price || "",
      bestFor: pkg.bestFor || "",
      status: pkg.status || "Active",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this package?")) return;

    try {
      await api.delete(`/packages/${id}`);
      fetchPackages();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      testsIncluded: "",
      price: "",
      bestFor: "",
      status: "Active",
    });
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-4">Health Packages</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid md:grid-cols-2 gap-4"
      >
        <input
          name="name"
          placeholder="Package Name"
          value={form.name}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

       <select
            name="bestFor"
            value={form.bestFor}
             onChange={handleChange}
             className="border p-2 rounded bg-white"
             required>
              <option value="">Select Best For</option>
               <option value="Men">Men</option>
               <option value="Women">Women</option>
               <option value="Senior Citizen">Senior Citizen</option>
               <option value="All">All</option>
        </select>


        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <textarea
          name="testsIncluded"
          placeholder="Tests (comma separated)"
          value={form.testsIncluded}
          onChange={handleChange}
          className="border p-2 rounded md:col-span-2"
        />

        <div className="md:col-span-2 flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {editingId ? "Update Package" : "Add Package"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p>Loading packages...</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="w-full text-sm border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Name</th>
                <th className="p-2">Tests</th>
                <th className="p-2">Price</th>
                <th className="p-2">Status</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg._id} className="border-t">
                  <td className="p-2">{pkg.name}</td>
                  <td className="p-2">
                    {Array.isArray(pkg.testsIncluded)
                      ? pkg.testsIncluded.join(", ")
                      : "-"}
                  </td>
                  <td className="p-2">₹{pkg.price}</td>
                  <td className="p-2">{pkg.status}</td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(pkg)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(pkg._id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {packages.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-4 text-center">
                    No packages found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
