import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomeCard() {
  const navigate = useNavigate();

  return (
    <div className="d-flex align-items-end justify-content-center vh-100 bg-light border mx-auto">
      <div className="w-100 px-3 py-4" style={{ maxWidth: "500px" }}>
        <div style={{ maxWidth: "900px" }} className="mx-auto">
          {/* Title */}
          <h2 className="fw-bold fs-4 text-dark text-start mb-1">
            Welcome to PopX
          </h2>

          {/* Paragraph */}
          <p className="fs-6 text-secondary text-start mb-4">
            Lorem ipsum dolor sit amet,
            <br /> consectetur adipiscing elit,
          </p>
        </div>

        {/* Buttons */}
        <div className="d-grid gap-2">
          <button
            className="btn fw-semibold text-white"
            style={{
              backgroundColor: "#6C25FF",
              height: "40px",
              width: "300px",
            }}
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="btn fw-bold"
            style={{
              backgroundColor: "#CEBBFB",
              height: "40px",
              width: "300px",
            }}
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
