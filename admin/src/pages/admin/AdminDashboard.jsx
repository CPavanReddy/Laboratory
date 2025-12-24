import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalTests: 0,
    totalPackages: 0,
    homeCollections: 0,
    contactEnquiries: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setStats(res.data);
    } catch (err) {
      console.error("Dashboard fetch failed", err);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard title="TOTAL TESTS" value={stats.totalTests} color="bg-blue-600" />
        <DashboardCard title="TOTAL PACKAGES" value={stats.totalPackages} color="bg-green-600" />
        <DashboardCard title="HOME COLLECTIONS" value={stats.homeCollections} color="bg-purple-600" />
        <DashboardCard title="CONTACT ENQUIRIES" value={stats.contactEnquiries} color="bg-orange-600" />
      </div>
    </div>
  );
}

function DashboardCard({ title, value, color }) {
  return (
    <div className={`${color} text-white p-6 rounded-lg shadow`}>
      <p className="text-sm">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}
