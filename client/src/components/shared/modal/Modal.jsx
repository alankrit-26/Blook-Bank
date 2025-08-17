import React, { useState } from "react";
import { useSelector } from "react-redux";
import InputType from "./../Form/InputType";
import API from "./../../../services/API";
import "./Modal.css";

const Modal = ({ show, onClose }) => {
  const [inventoryType, setInventoryType] = useState("in");
  const [bloodGroup, setBloodGroup] = useState("");
  const [quantity, setQuantity] = useState(0);
  const { user } = useSelector((state) => state.auth);

  const handleModalSubmit = async () => {
    try {
      if (!bloodGroup || !quantity) {
        return alert("Please provide all fields");
      }

      // Donor/Org cannot create OUT
      if (user?.role !== "hospital" && inventoryType === "out") {
        return alert("Only hospitals can record OUT inventory");
      }
      const mail=user.email
      const role=user.role
      const payload = {
        inventoryType,
        bloodGroup,
        quantity,
        mail,
        role
      };
      const token = user?.token;
      const { data } = await API.post("/create-inventory", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if(data?.message==='Your previous Entry varies from current Entry'){
        alert('Your previous Entry varies from current Entry');
        window.location.reload();
      }
      if (data?.success) {
        alert("New Record Created");
        window.location.reload();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
      console.log(error, "Inventory API Error");
    }
  };

  return (
    <div className={`modal-backdrop ${show ? "show" : ""}`}>
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Manage Blood Record</h2>
          <button className="btn-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          {/* Inventory Type */}
          <div className="form-check-group">
            <span>Record Type:</span>
            <div className="form-check">
              <input
                type="radio"
                name="inventoryType"
                value="in"
                checked={inventoryType === "in"}
                onChange={(e) => setInventoryType(e.target.value)}
              />
              <label>IN</label>
            </div>

            {/* Only hospital can select OUT */}
            {user?.role === "hospital" && (
              <div className="form-check">
                <input
                  type="radio"
                  name="inventoryType"
                  value="out"
                  checked={inventoryType === "out"}
                  onChange={(e) => setInventoryType(e.target.value)}
                />
                <label>OUT</label>
              </div>
            )}
          </div>

          {/* Blood Group */}
          <select
            className="form-select"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
            <option value="">Select Blood Group</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
          </select>

          {/* Quantity */}
          <InputType
            labelText="Quantity (ML)"
            labelFor="quantity"
            inputType="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary" onClick={handleModalSubmit}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
