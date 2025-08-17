import React from 'react'
import Header from './Header'
import './Layout.css'
import Sidebar from './SIdebar'

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      <div className="layout-container">
        <Sidebar/>
        <main className="main-content">{children}</main>
      </div>
    </>
  )
}

export default Layout
