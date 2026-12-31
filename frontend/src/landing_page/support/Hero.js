
import React from "react";

function Hero() {
  return (
    <div style={{ backgroundColor: "#f5f5f5", padding: "30px 0 45px" }}>
      <div className="container">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 style={{ fontSize: "42px", color: "#444" }}>
            Support Portal
          </h1>

          <button className="btn btn-primary px-4 py-3">
            My tickets
          </button>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <div className="d-flex align-items-center">
            <i className="fa-solid fa-magnifying-glass text-secondary me-4"></i>

            <input
              type="text"
              className="form-control border-0 shadow-none"
              placeholder="Eg: How do I open my account, How do I activate F&O..."
              style={{ fontSize: "20px" }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Hero;
