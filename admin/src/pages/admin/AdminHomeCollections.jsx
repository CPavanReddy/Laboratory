import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminHomeCollections() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await api.get("/home-collections", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch home collections", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("adminToken");
    await api.put(
      `/home-collections/${id}`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    fetchRequests();
  };

  const updateRemarks = async (id, remarks) => {
    const token = localStorage.getItem("adminToken");
    await api.put(
      `/home-collections/${id}`,
      { remarks },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Home Collection Requests
      </h1>

      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Patient</th>
                <th className="p-2">Mobile</th>
                <th className="p-2">Address</th>
                <th className="p-2">Tests</th>
                <th className="p-2">Preferred Time</th>
                <th className="p-2">Status</th>
                <th className="p-2">Remarks</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="p-2">{r.name}</td>
                  <td className="p-2">{r.mobile}</td>
                  <td className="p-2">{r.address}</td>
                  <td className="p-2">{r.tests?.join(", ")}</td>
                  <td className="p-2">
                    {r.preferredDate}<br />
                    {r.preferredTime}
                  </td>
                  <td className="p-2">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        r.status === "Completed"
                          ? "bg-green-600"
                          : r.status === "Cancelled"
                          ? "bg-red-600"
                          : "bg-yellow-600"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="p-2">
                    <textarea
                      defaultValue={r.remarks || ""}
                      onBlur={(e) =>
                        updateRemarks(r._id, e.target.value)
                      }
                      className="border rounded p-1 w-40"
                    />
                  </td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => updateStatus(r._id, "Completed")}
                      className="text-green-600 hover:underline"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => updateStatus(r._id, "Cancelled")}
                      className="text-red-600 hover:underline"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center p-4">
                    No home collection requests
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
