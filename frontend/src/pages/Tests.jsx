import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Tests() {
  const navigate = useNavigate();

  const [tests, setTests] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ================= FETCH TESTS ================= */
  useEffect(() => {
    const fetchTests = async () => {
      try {
        // ✅ PUBLIC ENDPOINT
        const res = await api.get("/admin/tests/public/active");
        setTests(res.data || []);
      } catch (err) {
        console.error("Failed to load tests", err);
        setError("Unable to load tests. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  /* ================= UNIQUE CATEGORIES ================= */
  const categories = useMemo(() => {
    const names = tests
      .map((t) => t.category?.name) // ✅ ONLY STRING
      .filter(Boolean);

    return ["All", ...new Set(names)];
  }, [tests]);

  /* ================= FILTER LOGIC ================= */
  const filteredTests = useMemo(() => {
    let data = [...tests];

    if (search.trim()) {
      data = data.filter((t) =>
        t.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      data = data.filter(
        (t) => t.category?.name === selectedCategory
      );
    }

    return data;
  }, [search, selectedCategory, tests]);

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          Diagnostic Tests
        </h1>

        {/* FILTERS */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search test name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-4 py-2 rounded w-full md:w-1/2"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border px-4 py-2 rounded w-full md:w-1/4"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* STATES */}
        {loading && (
          <p className="text-center text-gray-500">Loading tests...</p>
        )}

        {!loading && error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {!loading && !error && filteredTests.length === 0 && (
          <p className="text-center text-gray-500">No tests found</p>
        )}

        {/* TEST CARDS */}
        {!loading && !error && filteredTests.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredTests.map((test) => (
              <div
                key={test._id}
                className="bg-white rounded-xl p-6 shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border"
              >
                <h2 className="text-xl font-semibold mb-1">
                  {test.name}
                </h2>

                <p className="text-sm text-gray-500 mb-2">
                  Category: {test.category?.name}
                </p>

                <p className="text-sm text-gray-700 mb-3">
                  {test.description || "No description available"}
                </p>

                <p className="text-lg font-bold mb-4">
                  ₹ {test.price}
                </p>

                <button
                  onClick={() => navigate("/home-collection")}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                  Book Test
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
