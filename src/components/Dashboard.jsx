import React from "react";

export default function Dashboard() {
  return (
    <div className="d-flex align-items-start justify-content-center vh-100 bg-light border">
      {/* Card */}
      <div className="w-100" style={{ maxWidth: "500px" }}>
        {/* Header */}
        <div
          className="px-4 py-4 text-start card-header bg-white border-0"
          style={{
            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)", // bottom shadow only
          }}
        >
          <h5 className="mb-0 fw-semibold">Account Settings</h5>
        </div>

        {/* Body */}
        <div className="card-body px-4 py-4">
          <div className="d-flex align-items-center mb-4">
            {/* Profile Image */}
            <div className="position-relative">
              <img
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
                alt="Profile"
                className="rounded-circle"
                width="80"
                height="80"
              />
              {/* Camera Icon */}
              <span
                className="position-absolute bottom-0 end-0 rounded-circle p-1 d-flex align-items-center justify-content-center"
                style={{
                  backgroundColor: "#6C25FF",
                  width: "24px",
                  height: "24px",
                }}
              >
                <i
                  className="bi bi-camera-fill"
                  style={{ color: "#fff", fontSize: "14px" }}
                ></i>
              </span>
            </div>

            {/* Name & Email */}
            <div className="ms-3 text-start">
              <h6 className="fw-bold mb-1">Marry Doe</h6>
              <p className="text-muted mb-0 fw-semibold">Marry@Gmail.Com</p>
            </div>
          </div>

          {/* Description */}
          <p className="fw-semibold mb-0 pb-1">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing <br /> Elitr, Sed
            Diam Nonumy Eirmod Tempor Invidunt Ut <br /> Labore Et Dolore Magna
            Aliquam Erat, Sed Diam
          </p>
        </div>

        {/* Dashed line */}
        <div style={{ borderBottom: "3px dashed #ccc" }}></div>
      </div>
    </div>
  );
}
