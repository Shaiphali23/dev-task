import React from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  return (
    <div className="d-flex flex-column vh-100 bg-light border">
      <div className="w-100 px-3 py-4" style={{ maxWidth: "500px" }}>
        {/* Heading */}
        <h2 className="fw-bold text-dark text-start mb-4">
          Create your <br /> PopX account
        </h2>

        {/* Form */}
        <form>
          {/* Full Name */}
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
              Full Name<span className="text-danger fw-bold">*</span>
            </label>
            <input
              type="text"
              className="form-control custom-input"
              placeholder="Marry Doe"
              style={{
                border: "2px solid #E0E0E0",
                borderRadius: "6px",
                height: "40px",
                fontSize: "14px",
                width: "300px"
              }}
            />
          </div>

          {/* Phone number */}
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
              Phone number<span className="text-danger fw-bold">*</span>
            </label>
            <input
              type="tel"
              className="form-control custom-input"
              placeholder="Marry Doe"
              style={{
                border: "2px solid #E0E0E0",
                borderRadius: "6px",
                height: "40px",
                fontSize: "14px",
                width: "300px"
              }}
            />
          </div>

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
              Email address<span className="text-danger fw-bold">*</span>
            </label>
            <input
              type="email"
              className="form-control custom-input"
              placeholder="Marry Doe"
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
              Password<span className="text-danger fw-bold">*</span>
            </label>
            <input
              type="password"
              className="form-control custom-input"
              placeholder="Marry Doe"
              style={{
                border: "2px solid #E0E0E0",
                borderRadius: "6px",
                height: "40px",
                fontSize: "14px",
                width: "300px"
              }}
            />
          </div>

          {/* Company Name */}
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
              Company name
            </label>
            <input
              type="text"
              className="form-control custom-input"
              placeholder="Marry Doe"
              style={{
                border: "2px solid #E0E0E0",
                borderRadius: "6px",
                height: "40px",
                fontSize: "14px",
                width: "300px"
              }}
            />
          </div>

          {/* Radio buttons */}
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">
              Are you an Agency?<span className="text-danger fw-bold">*</span>
            </label>
            <div>
              {/* YES */}
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="agency"
                  id="yes"
                  style={{
                    accentColor: "#6C25FF",
                    WebkitAppearance: "auto",
                    appearance: "auto",
                  }}
                  defaultChecked
                />
                <label className="form-check-label" htmlFor="yes">
                  Yes
                </label>
              </div>
              {/* No */}
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="agency"
                  id="no"
                  style={{
                    accentColor: "#6C25FF",
                    WebkitAppearance: "auto",
                    appearance: "auto",
                  }}
                />
                <label className="form-check-label" htmlFor="no">
                  No
                </label>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Bottom Button */}
      <div className="mt-auto mx-auto px-3 pb-4 w-100" style={{ maxWidth: "500px" }}>
        <button
          type="submit"
          className="btn text-white fw-semibold w-100"
          style={{ backgroundColor: "#6C25FF", height: "40px", width: "300px" }}
          onClick={() => navigate("/dashboard")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
