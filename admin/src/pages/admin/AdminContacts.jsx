import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      const res = await api.get("/contacts");
      setContacts(res.data);
    } catch (err) {
      alert("Failed to load enquiries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const updateStatus = async (id) => {
    await api.put(`/contacts/${id}`, { status: "Resolved" });
    fetchContacts();
  };

  if (loading) return <p className="mt-10 text-center">Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin – Enquiries</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Phone</th>
            <th className="p-2">Message</th>
            <th className="p-2">Date</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((c) => (
            <tr key={c._id} className="border-t">
              <td className="p-2">{c.name}</td>
              <td className="p-2">{c.mobile}</td> 
              <td className="p-2">{c.message}</td>
              <td className="p-2">
                {new Date(c.createdAt).toLocaleString()}
              </td>
              <td className="p-2">
                {c.status !== "Resolved" && (
                  <button
                    onClick={() => updateStatus(c._id)}
                    className="text-blue-600 hover:underline"
                  >
                    Mark Resolved
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
