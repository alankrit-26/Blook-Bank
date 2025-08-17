import React from "react";
import "./About.css";
import { ShieldCheck, Users, Database, Activity } from "lucide-react";

const About = () => {
  return (
    <div className="admin-home-container">
      {/* Hero Section */}
      <header className="admin-hero">
        <h1 className="admin-title">Welcome, Alankrit</h1>
        <p className="admin-subtitle">
          Manage donors, monitor blood inventory, and oversee the system
          operations — all in one place.
        </p>
      </header>

      {/* Intro / About Project Section */}
      <section className="project-intro">
        <h2>About This Project</h2>
        <p className="project-details">
          {/* Leave this space editable for you to add later */}
          The Blood Bank Project is made to streamline the workflow between donors, organizations and hospital.The project ensures the 
          transparency in the blood records,the details of donors are properly stored and provides a proper Analytics about all the requirement 
          that the users may need.All the functions are fully working and the authentication of users are properly maintained by advanced security mechanisms.
          Hope this project will provide you all the necessary operations you need
        </p>
        <p className="sign">-Alankrit(Admin)</p>
      </section>

      {/* Features / Highlights Section */}
      <section className="features">
        <h2>Admin Capabilities</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <Users className="feature-icon" />
            <h3>Manage Donors</h3>
            <p>
              View, edit, and remove donor details to maintain an up-to-date
              database.
            </p>
          </div>
          <div className="feature-card">
            <Database className="feature-icon" />
            <h3>Inventory Tracking</h3>
            <p>
              Monitor real-time availability of blood groups with secure logs.
            </p>
          </div>
          <div className="feature-card">
            <Activity className="feature-icon" />
            <h3>Analytics</h3>
            <p>
              Access dashboards and reports to analyze donations and requests.
            </p>
          </div>
          <div className="feature-card">
            <ShieldCheck className="feature-icon" />
            <h3>System Security</h3>
            <p>
              Ensure data privacy and system security with controlled access.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
