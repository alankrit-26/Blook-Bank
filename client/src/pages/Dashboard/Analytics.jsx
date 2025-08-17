import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import API from "../../services/API";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
import "./Analytics.css";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#E63946", "#6A0572"];

const Analytics = () => {
  const { user } = useSelector((s) => s.auth);
  const [inData, setInData] = useState([]);    // expected: [{ _id: 'A+', total: 13 }, ...]
  const [outData, setOutData] = useState([]);
  const [roles, setRoles] = useState({ donors: 0, hospitals: 0, Organization: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // if (!user?.token) { setLoading(false); return; }

    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const { data } = await API.get("/get-bloodDetails", {
          headers: { Authorization: `Bearer ${user.token}` },
        });

        console.log("✅ /get-bloodDetails response:", data);

        // Defensive assignment (guarantee arrays)
        setInData(Array.isArray(data?.inData) ? data.inData : []);
        setOutData(Array.isArray(data?.outData) ? data.outData : []);
        setRoles(data?.roleCounts || { donors: 0, hospitals: 0, orgs: 0, total: 0 });
        setError(null);
      } catch (err) {
        console.error("❌ Analytics fetch error:", err);
        setError("Failed to load analytics");
        setInData([]);
        setOutData([]);
        setRoles({ donors: 0, hospitals: 0, orgs: 0, total: 0 });
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  // Totals computed safely
  const totalIn = (inData || []).reduce((s, x) => s + (Number(x.total) || 0), 0);
  const totalOut = (outData || []).reduce((s, x) => s + (Number(x.total) || 0), 0);
  const net = totalIn - totalOut;

  // Merge IN & OUT per blood group for grouped bar chart
  const mergedIO = useMemo(() => {
    const map = new Map();
    (inData || []).forEach(({ _id, total }) => {
      map.set(_id, { bloodGroup: _id, inQty: Number(total) || 0, outQty: 0 });
    });
    (outData || []).forEach(({ _id, total }) => {
      const prev = map.get(_id) || { bloodGroup: _id, inQty: 0, outQty: 0 };
      map.set(_id, { ...prev, outQty: Number(total) || 0 });
    });
    return Array.from(map.values()).sort((a, b) => a.bloodGroup.localeCompare(b.bloodGroup));
  }, [inData, outData]);

  const rolePieData = [
    { name: "Donors", value: roles.donors || 0 },
    { name: "Hospitals", value: roles.hospitals || 0 },
    { name: "Orgs", value: roles.orgs || 0 },
  ];
  const bloodTable = useMemo(() => {
    const map = new Map();
    inData.forEach(({ _id, total }) => map.set(_id, { bloodGroup: _id, inQty: total, outQty: 0 }));
    outData.forEach(({ _id, total }) => {
      const prev = map.get(_id) || { bloodGroup: _id, inQty: 0, outQty: 0 };
      map.set(_id, { ...prev, outQty: total });
    });
    return Array.from(map.values()).sort((a, b) => a.bloodGroup.localeCompare(b.bloodGroup));
  }, [inData, outData]);
  if (loading) return <div className="analytics-loading">Loading analytics...</div>;
  if (error) return <div className="analytics-error">{error}</div>;

  return (
    <div className="analytics-container">
      <h2 className="analytics-title">Blood Bank Analytics</h2>

      <div className="analytics-cards">
        <div className="kpi-card">
          <div className="kpi-label">Total Users</div>
          <div className="kpi-value">{roles.total}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Donors</div>
          <div className="kpi-value">{roles.donors}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Hospitals</div>
          <div className="kpi-value">{roles.hospitals}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Organizations</div>
          <div className="kpi-value">{roles.orgs}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total IN Units</div>
          <div className="kpi-value">{totalIn}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total OUT Units</div>
          <div className="kpi-value">{totalOut}</div>
        </div>
        <div className={`kpi-card ${net >= 0 ? "positive" : "negative"}`}>
          <div className="kpi-label">Net Available</div>
          <div className="kpi-value">{net}</div>
        </div>
      </div>

      <div className="analytics-grid">
        {/* IN bar chart */}
        <div className="chart-card">
          <div className="chart-title">IN by Blood Group</div>
          {inData.length === 0 ? (
            <div className="no-data">No IN data</div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={inData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" name="IN Units" fill="#0088FE" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Role pie */}
        <div className="chart-card">
          <div className="chart-title">Users by Role</div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={rolePieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label
              >
                {rolePieData.map((entry, idx) => (
                  <Cell key={`cell-role-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* IN vs OUT grouped bar */}
        <div className="chart-card wide">
          <div className="chart-title">IN vs OUT by Blood Group</div>
          {mergedIO.length === 0 ? (
            <div className="no-data">No data to compare</div>
          ) : (
            <ResponsiveContainer width="100%" height={380}>
              <BarChart data={mergedIO}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bloodGroup" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="inQty" name="IN Units" fill="#00C49F" />
                <Bar dataKey="outQty" name="OUT Units" fill="#FF8042" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
      <h3 className="table-title">Net Available per Blood Group</h3>
      <div className="table-container">
        <table className="blood-table">
          <thead>
            <tr>
              <th>Blood Group</th>
              <th>IN Units</th>
              <th>OUT Units</th>
              <th>Net Available</th>
            </tr>
          </thead>
          <tbody>
            {bloodTable.map(({ bloodGroup, inQty, outQty }) => (
              <tr key={bloodGroup}>
                <td>{bloodGroup}</td>
                <td>{inQty}</td>
                <td>{outQty}</td>
                <td>{inQty - outQty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Optional: raw debug view */}
      <div className="debug-area">
        <details>
          <summary>Raw API response (debug)</summary>
          <pre>{JSON.stringify({ inData, outData, roles, totalIn, totalOut }, null, 2)}</pre>
        </details>
      </div>
    </div>
  );
};

export default Analytics;
