
import React from "react";

function Signup() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-6 text-center">
          <h1 className="mb-3">Open a free demat and trading account</h1>

          <p className="text-muted mb-4">
            Start investing in stocks, derivatives, mutual funds and more.
          </p>

          <div className="input-group mb-3">
            <span className="input-group-text">+91</span>
            <input
              type="tel"
              className="form-control p-3"
              placeholder="Enter your mobile number"
            />
          </div>

          <button className="btn btn-primary w-100 p-3">
            Get started
          </button>

          <p className="text-muted mt-4">
            By proceeding, you agree to our terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
