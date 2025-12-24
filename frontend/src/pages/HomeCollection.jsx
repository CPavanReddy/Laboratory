import { useEffect, useState } from "react";
import api from "../api/axios";

export default function HomeCollection() {
  const [tests, setTests] = useState([]);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    tests: [],
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const res = await api.get("/admin/tests/public/active");
      setTests(res.data);
    } catch (err) {
      console.error("Failed to load tests");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleTest = (testName) => {
    setForm((prev) => ({
      ...prev,
      tests: prev.tests.includes(testName)
        ? prev.tests.filter((t) => t !== testName)
        : [...prev.tests, testName],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post("/home-collections", form);
      alert("Home collection request submitted successfully");
      setForm({
        name: "",
        mobile: "",
        email: "",
        address: "",
        preferredDate: "",
        preferredTime: "",
        tests: [],
        message: "",
      });
    } catch (err) {
      alert("Failed to submit request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Home Sample Collection
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded shadow space-y-4"
        >
          <input name="name" placeholder="Patient Name" value={form.name} onChange={handleChange} required className="w-full border p-2 rounded" />
          <input name="mobile" placeholder="Mobile Number" value={form.mobile} onChange={handleChange} required className="w-full border p-2 rounded" />
          <input name="email" placeholder="Email (optional)" value={form.email} onChange={handleChange} className="w-full border p-2 rounded" />
          <textarea name="address" placeholder="Address" value={form.address} onChange={handleChange} required className="w-full border p-2 rounded" />

          <div className="grid md:grid-cols-2 gap-4">
            <input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange} required className="border p-2 rounded" />
            <input type="time" name="preferredTime" value={form.preferredTime} onChange={handleChange} required className="border p-2 rounded" />
          </div>

          <div>
            <p className="font-medium mb-2">Select Tests</p>
            <div className="grid md:grid-cols-2 gap-2">
              {tests.map((t) => (
                <label key={t._id} className="flex items-center gap-2">
                  <input type="checkbox" checked={form.tests.includes(t.name)} onChange={() => toggleTest(t.name)} />
                  {t.name}
                </label>
              ))}
            </div>
          </div>

          <textarea name="message" placeholder="Message (optional)" value={form.message} onChange={handleChange} className="w-full border p-2 rounded" />

          <button disabled={submitting} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            {submitting ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </div>
    </div>
  );
}
