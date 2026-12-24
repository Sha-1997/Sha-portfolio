import { useEffect, useState } from "react";
import { Eye, RefreshCw, Users, CalendarDays } from "lucide-react";

import api from "../../lib/api";
import "./Visitors.css";

function formatDubaiTime(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(value));
}

function Visitors() {
  const [visits, setVisits] = useState([]);
  const [total, setTotal] = useState(0);
  const [today, setToday] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchVisits = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/visits");
      setVisits(response.data.data || []);
      setTotal(response.data.total || 0);
      setToday(response.data.today || 0);
    } catch (err) {
      console.error("Fetch visits error:", err);
      setError(err.response?.data?.message || "Failed to load visitor logs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  return (
    <div className="visitors-page">
      <div className="visitors-header">
        <div>
          <h1>Visitors</h1>
          <p>Who visited your portfolio, from where, and when (Dubai time).</p>
        </div>
        <button
          className="visitors-refresh"
          onClick={fetchVisits}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="visitors-stats">
        <div className="visitor-stat-card">
          <Users size={26} />
          <div>
            <strong>{total}</strong>
            <span>Total visits</span>
          </div>
        </div>
        <div className="visitor-stat-card">
          <CalendarDays size={26} />
          <div>
            <strong>{today}</strong>
            <span>Visits today</span>
          </div>
        </div>
        <div className="visitor-stat-card">
          <Eye size={26} />
          <div>
            <strong>{visits.length}</strong>
            <span>Showing latest</span>
          </div>
        </div>
      </div>

      {error && <p className="visitors-error">{error}</p>}

      <div className="visitors-table-wrap">
        {loading ? (
          <p className="visitors-empty">Loading visitor logs...</p>
        ) : visits.length === 0 ? (
          <p className="visitors-empty">
            No visits recorded yet. Share your portfolio link and check back.
          </p>
        ) : (
          <table className="visitors-table">
            <thead>
              <tr>
                <th>Date / Time (Dubai)</th>
                <th>IP Address</th>
                <th>Location</th>
                <th>Page</th>
                <th>Device / Browser</th>
                <th>Referrer</th>
              </tr>
            </thead>
            <tbody>
              {visits.map((visit) => (
                <tr key={visit.id}>
                  <td>{formatDubaiTime(visit.createdAt)}</td>
                  <td className="visitors-ip">{visit.ipAddress}</td>
                  <td>
                    {[visit.city, visit.country].filter(Boolean).join(", ") ||
                      "-"}
                  </td>
                  <td>{visit.path}</td>
                  <td>
                    {[visit.device, visit.browser]
                      .filter(Boolean)
                      .join(" · ") || "-"}
                  </td>
                  <td className="visitors-referrer" title={visit.referrer || ""}>
                    {visit.referrer || "Direct"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Visitors;
