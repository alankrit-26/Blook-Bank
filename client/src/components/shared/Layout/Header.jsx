import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import './Header.css'

const Header = () => {
    const { user } = useSelector(state => state.auth);
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.clear();
        alert("Logout Successfully");
        navigate('/login');
    }
    const handleAnalytics=()=>{
        navigate("/analytics");
    }
    return (
        <div className="header">
            <div className="header-title">BLOOD BANK APP</div>
            <div className="header-right">
                <div className="header-user">Welcome {user?.name || user?.hospitalName || user?.organizationName}</div>
                <div className='header-role'>{user?.role}</div>
                <button className="header-btn" onClick={handleLogout}>
                    Logout
                </button>
                <button className="analytics-btn" onClick={handleAnalytics}>
                    Analytics
                </button>
            </div>
        </div>
    )
}

export default Header
