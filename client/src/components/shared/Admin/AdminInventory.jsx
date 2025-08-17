import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import API from "../../../services/API.jsx"
import "./AdminHospital.css";

const AdminHospital= () => {
  const { user } = useSelector((state) => state.auth);
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDonors = async () => {
    try {
      const { data } = await API.get("/admin/organization/get", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setDonors(data || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch donors");
      setLoading(false);
    }
  };
  console.log(donors);
  useEffect(() => {
    fetchDonors();
  }, []);

  const handleDelete = async (donorId) => {
    if (!window.confirm("Are you sure you want to delete this donor?")) return;
    try {
      await API.delete(`/admin/organization/del/${donorId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setDonors((prev) => prev.filter((d) => d._id !== donorId));
    } catch (err) {
      console.error(err);
      alert("Failed to delete donor");
    }
  };

  const handleEdit = async (donor) => {
    // Open modal or prompt for editing donor info
    const name = prompt("Name", donor.name);
    const phone = prompt("Phone", donor.phone);
    if (!name || !phone) return;

    try {
      const { data } = await API.put(
        `/admin/organization/update/${donor._id}`,
        { ...donor, name, phone },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setDonors((prev) => prev.map((d) => (d._id === donor._id ? data.donor : d)));
      alert("Donor updated successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to update donor");
    }
  };

  if (loading) return <div>Loading donors...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="admin-donors-container">
      <h2>All Organizations</h2>
      <table className="donors-table">
        <thead>
          <tr>
            <th>Organization Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {donors.map((donor) => (
            <tr key={donor._id}>
              <td>{donor.organization}</td>
              <td>{donor.email}</td>
              <td>{donor.phone}</td>
              <td>
                <button className="btn edit" onClick={() => handleEdit(donor)}>
                  Edit
                </button>
                <button className="btn delete" onClick={() => handleDelete(donor._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminHospital;
