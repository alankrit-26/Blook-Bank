import React from 'react'
import { userMenu } from './Menus/userMenu'
import { useLocation, Link } from 'react-router-dom'
import './Sidebar.css'
import { useSelector } from 'react-redux'
import { adminMenu } from './Menus/adminMenu'
const Sidebar = () => {
  const location = useLocation()
  const {user}=useSelector((state)=>state.auth)
  return (
    <div className="sidebar">
      {user.role!=='admin' && userMenu.map((menu) => {
        const isActive = location.pathname === menu.path;
        return (
          <div key={menu.path} className={`menu-item ${isActive && 'active'}`}>
            <i className={menu.icon}></i>
            <Link to={menu.path}>{menu.name}</Link>
          </div>
        );
      })}
      {user.role==='admin' && adminMenu.map((menu) => {
        const isActive = location.pathname === menu.path;
        return (
          <div key={menu.path} className={`menu-item ${isActive && 'active'}`}>
            <i className={menu.icon}></i>
            <Link to={menu.path}>{menu.name}</Link>
          </div>
        );
      })}
    </div>

  )
}

export default Sidebar
