import React, { useEffect, useState } from 'react';
import Layout from '../../components/shared/Layout/Layout.jsx';
import { useSelector } from 'react-redux';
import API from '../../services/API.jsx';
import './Donar.css';

const Donar = () => {
    const [donorData, setDonorData] = useState(null);
    const [donations, setDonations] = useState([]);
    const { user } = useSelector((state) => state.auth);



    const orgshow = user.organization;
    const donorname = user.name;
    const getDetails = async () => {
        try {
            const UID = user.email;
            const response = await API.get(`/get-donars?email=${UID}`, {
                headers: { Authorization: `Bearer ${user.token}` },
            });

            setDonorData(response.data.donor);       // donor/org profile
            setDonations(response.data.donations);   // array (can be empty)
        } catch (error) {
            console.error("Error fetching donor details:", error);
        }
    };


    useEffect(() => {
        getDetails();
    }, []);

    if (!donorData) return <Layout>Loading donor data...</Layout>;

    return (
        <Layout>
            <div className="donor-container">
                {orgshow ? <h1>Organization</h1> : <h1>Donor</h1>}
                <table className="donor-table">
                    <tbody>
                        <tr>
                            <th>Name</th>
                            <td>{donorData.name}</td>
                        </tr>
                        <tr>
                            <th>Email</th>
                            <td>{donorData.email}</td>
                        </tr>
                        <tr>
                            <th>Role</th>
                            <td>{donorData.role}</td>
                        </tr>
                        <tr>
                            <th>Phone</th>
                            <td>{donorData.phone || "N/A"}</td>
                        </tr>
                        <tr>
                            <th>Address</th>
                            <td>{donorData.address || "N/A"}</td>
                        </tr>
                    </tbody>
                </table>

                <h2>Blood Donations</h2>
                {donations.length === 0 ? (
                    <p>No donations found</p>
                ) : (
                    <table className="donation-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Blood Group</th>
                                <th>Quantity (ML)</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {donations.map((donation, idx) => (
                                <tr key={donation._id}>
                                    <td>{idx + 1}</td>
                                    <td>{donation.bloodGroup}</td>
                                    <td>{donation.quantity}</td>
                                    <td>{new Date(donation.createdAt).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </Layout>
    );
};

export default Donar;
