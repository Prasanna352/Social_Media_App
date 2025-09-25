import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Call backend directly without Authorization header
      const res = await axios.get("http://localhost:9090/api/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching admin stats:", err);
      setError("Failed to fetch stats. Check backend or CORS settings.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {stats ? (
        <p>Total Users: {stats.totalUsers}</p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
