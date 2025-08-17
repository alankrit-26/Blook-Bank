import React, { useState } from "react";
import InputType from "./InputType";
import { Link, useNavigate } from "react-router-dom";
import "./Form.css";
import { useDispatch } from "react-redux";
import { authAction, authRegister } from "../../../redux/features/authAction";
import { toast } from "react-toastify";

const Form = ({ formType, submitBtn, formTitle }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("donar");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password) {
      return toast.error("Email and Password are required");
    }

    if (formType === "register") {
      if ((role === "donar" || role === "admin") && !name) {
        return toast.error("Name is required");
      }
      if (role === "organization" && !organization) {
        return toast.error("Organization Name is required");
      }
      if (role === "hospital" && !hospitalName) {
        return toast.error("Hospital Name is required");
      }
    }

    // Dispatch
    if (formType === "login") {
      dispatch(authAction({ role, email, password }))
    .unwrap()
    .then(() => {
      toast.success("Login Successful");
      navigate('/'); 
    })
    .catch((err) => toast.error(err));
    } else if (formType === "register") {
      dispatch(
        authRegister({
          name,
          role,
          email,
          password,
          phone,
          organization,
          address,
          hospitalName,
          website,
        })
      )
        .unwrap()
        .then(() => {
          toast.success("Registration Successful");
          navigate("/login"); // redirect after success
        })
        .catch((err) => toast.error(err));
    }
  };

  return (
    <div className="form-bg">
      <div className="form-wrapper">
        <form className="custom-form" onSubmit={handleSubmit}>
          <h1 className="form-title">{formTitle}</h1>
          <hr className="form-divider" />

          <div className="role-selection">
            {["donar", "admin", "hospital", "organization"].map((r) => (
              <label key={r} className="role-option">
                <input
                  type="radio"
                  name="role"
                  value={r}
                  checked={role === r}
                  onChange={(e) => setRole(e.target.value)}
                />
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </label>
            ))}
          </div>

          {formType === "login" ? (
            <>
              <InputType
                labelText="Email"
                labelFor="forEmail"
                inputType="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputType
                labelText="Password"
                labelFor="forPassword"
                inputType="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </>
          ) : (
            <>
              {(role === "admin" || role === "donar") && (
                <InputType
                  labelText="Name"
                  labelFor="forName"
                  inputType="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              )}
              {role === "organization" && (
                <InputType
                  labelText="Organization Name"
                  labelFor="forOrganization"
                  inputType="text"
                  name="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                />
              )}
              {role === "hospital" && (
                <InputType
                  labelText="Hospital Name"
                  labelFor="forHospitalName"
                  inputType="text"
                  name="hospitalName"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                />
              )}

              <InputType
                labelText="Email"
                labelFor="forEmail"
                inputType="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputType
                labelText="Password"
                labelFor="forPassword"
                inputType="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <InputType
                labelText="Website"
                labelFor="forWebsite"
                inputType="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
              <InputType
                labelText="Address"
                labelFor="forAddress"
                inputType="text"
                name="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <InputType
                labelText="Phone"
                labelFor="forPhone"
                inputType="text"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </>
          )}

          <div className="form-footer">
            <p className="form-switch">
              {formType === "login" ? (
                <>
                  Not registered? <Link to="/register">Register here</Link>
                </>
              ) : (
                <>
                  Already a user? <Link to="/login">Login here</Link>
                </>
              )}
            </p>
            <button className="form-submit" type="submit">
              {submitBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
