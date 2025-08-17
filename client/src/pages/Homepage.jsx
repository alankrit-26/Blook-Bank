import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Spinner from "../components/shared/Spinner";
import Layout from "../components/shared/Layout/Layout";
import Modal from "../components/shared/modal/Modal";
import API from "../services/API";
import "./Homepage.css";

function Homepage() {
  const { user, loading, error } = useSelector((state) => state.auth);
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState([]);
  const [filterType, setFilterType] = useState("in"); // ✅ match backend case

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const getBloodRecords = async () => {
    try {
      const { data } = await API.get(
        `/get-inventory?inventoryType=${filterType}`, // ✅ match backend route
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );

      if (data?.success) {
        setData(data?.inventory || []); // ✅ use "inventory" from backend
      }
    } catch (error) {
      console.error("Error fetching inventory:", error);
    }
  };
  useEffect(() => {
    getBloodRecords();
  }, [filterType]);

  return (
    <Layout>
      {error && <span>{error}</span>}
      {loading ? (
        <Spinner />
      ) : (
        <div className="homepage-container">
          <div className="homepage-header">
            <h2 className="homepage-title">Inventory Records</h2>
            <div className="toggle-buttons">
              <button
                className={filterType === "in" ? "active" : ""}
                onClick={() => setFilterType("in")}
              >
                IN Records
              </button>
              <button
                className={filterType === "out" ? "active" : ""}
                onClick={() => setFilterType("out")}
              >
                OUT Records
              </button>
            </div>
            {
              user.role!=='admin' && (
                <button className="add-inventory-btn" onClick={handleOpenModal}>
              ADD INVENTORY
            </button>
              )
            }
          </div>

          <Modal show={showModal} onClose={handleCloseModal} />

          {data.length === 0 ? (
            <p className="no-records">No {filterType} inventory records found.</p>
          ) : (
            <div className="inventory-table-wrapper">
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Inventory Type</th>
                    <th>Blood Group</th>
                    <th>Quantity (ML)</th>
                    {filterType === "in" ? (
                      <th>Donor Email</th>
                    ) : (
                      <th>Hospital Email</th>
                    )}
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((record, index) => (
                    <tr key={record._id}>
                      <td>{index + 1}</td>
                      <td>{record.inventoryType}</td>
                      <td>{record.bloodGroup}</td>
                      <td>{record.quantity}</td>
                      {filterType === "in" ? (
                        <td>{record.donorEmail || record.hospitalEmail}</td>
                      ) : (
                        <td>{record.hospitalEmail || "N/A"}</td>
                      )}
                      <td>{new Date(record.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}

export default Homepage;
