import React, { useEffect, useState } from 'react'
import Layout from '../../components/shared/Layout/Layout.jsx'
import API from '../../services/API.jsx'
import { useSelector } from 'react-redux'
import './Hospital.css'   // 👈 CSS file

const Hospital = () => {
  const { user } = useSelector((state) => state.auth);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get(
          `/get-hospital?email=${user.email}&role=${user.role}`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (user?.email && user?.role) {
      fetchData();
    }
  }, [user]);

  const value = data?.details || [];

  return (
    <Layout>
      <div className="hospital-container">
        <h2 className="hospital-title">Hospital Records</h2>

        {value.length === 0 ? (
          <p className="no-records">No Records Present</p>
        ) : (
          <table className="hospital-table">
            <thead>
              <tr>
                <th>Blood Group</th>
                <th>Quantity</th>
                <th>Type</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {value.map((val, index) => (
                <tr key={index}>
                  <td>{val.bloodGroup}</td>
                  <td>{val.quantity}</td>
                  <td>{val.inventoryType}</td>
                  <td>{new Date(val.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  )
}

export default Hospital
