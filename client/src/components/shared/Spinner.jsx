import React from 'react';
import './Spinner.css';

const Spinner = () => {
  return (
    <div className="spinner-wrapper">
      <div className="spinner">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <p className="spinner-text">Loading...</p>
    </div>
  );
};

export default Spinner;
