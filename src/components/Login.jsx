import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  return (
    <div className="d-flex align-items-start justify-content-center vh-100 bg-light border">
      <div className="w-100 px-3 py-4" style={{ maxWidth: "500px" }}>
        {/* Heading */}
        <h2 className="fw-bold fs-4 text-dark text-start mb-2">
          Signin to your <br /> PopX account
        </h2>

        {/* Paragraph */}
        <p className="fs-6 text-secondary text-start mb-4">
          Lorem ipsum dolor sit amet,
          <br /> consectetur adipiscing elit,
        </p>

        {/* Form */}
        <form>
          {/* Email */}
          <div className="mb-4 position-relative">
            <label
              className="position-absolute px-1"
              style={{
                top: "-10px",
                left: "12px",
                fontSize: "13px",
                color: "#6C25FF",
                backgroundColor: "#fff",
                fontWeight: "semibold",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              className="form-control w-100"
              placeholder="Enter email address"
              style={{
                border: "2px solid #E0E0E0",
                borderRadius: "6px",
                height: "40px",
                fontSize: "14px",
                width: "300px"
              }}
            />
          </div>

          {/* Password */}
          <div className="mb-4 position-relative">
            <label
              className="position-absolute px-1"
              style={{
                top: "-10px",
                left: "12px",
                fontSize: "13px",
                color: "#6C25FF",
                backgroundColor: "#fff",
                fontWeight: "semibold",
              }}
            >
              Password
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              style={{
                border: "2px solid #E0E0E0",
                borderRadius: "6px",
                height: "40px",
                width: "300px",
                fontSize: "14px",
              }}
            />
          </div>

          {/* Login Button */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn fw-semibold"
              style={{
                backgroundColor: "#CBCBCB", // light gray
                color: "#fff",
                height: "40px",
              }}
              onClick={() => navigate("/dashboard")}
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
