import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Packages() {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await api.get("/packages/public/active");
      setPackages(res.data || []);
    } catch (error) {
      console.error("Failed to load packages", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-10">
          Health Packages
        </h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading packages...</p>
        ) : packages.length === 0 ? (
          <p className="text-center text-gray-500">No packages available</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg._id}
                className="bg-white rounded shadow p-6 hover:shadow-lg transition"
              >
                <h2 className="text-xl font-semibold mb-2">{pkg.name}</h2>

                <p className="text-sm text-gray-600 mb-3">
                  Best for:{" "}
                  <span className="font-medium">{pkg.bestFor || "-"}</span>
                </p>

                <ul className="text-sm text-gray-700 mb-4 list-disc list-inside">
                  {pkg.testsIncluded.map((test, idx) => (
                    <li key={idx}>{test}</li>
                  ))}
                </ul>

                <p className="text-lg font-bold mb-4">₹ {pkg.price}</p>

                <button
                  onClick={() => navigate("/contact")}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                  Contact Us
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
