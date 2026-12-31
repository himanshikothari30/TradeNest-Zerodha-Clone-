



import React, { useState } from "react";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://tradenest-zerodha-clone.onrender.com/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      alert("Account created successfully!");

      // Redirect to Login page on landing website
      window.location.href =
        "https://trade-nest-zerodha-clone.vercel.app/login";

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <h1 className="text-center mb-3">
            Create your TradeNest Account
          </h1>

          <p className="text-muted text-center mb-4">
            Start your investing journey with TradeNest.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="fullName"
              className="form-control p-3 mb-3"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              className="form-control p-3 mb-3"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <div className="input-group mb-3">
              <span className="input-group-text">+91</span>

              <input
                type="tel"
                name="mobile"
                className="form-control p-3"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                maxLength="10"
                pattern="[6-9][0-9]{9}"
                required
              />
            </div>

            <input
              type="password"
              name="password"
              className="form-control p-3 mb-3"
              placeholder="Create Password (minimum 8 characters)"
              value={formData.password}
              onChange={handleChange}
              minLength="8"
              required
            />

            {message && (
              <p className="text-danger">{message}</p>
            )}

            <button
              type="submit"
              className="btn btn-primary w-100 p-3"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Get Started"}
            </button>

          </form>

          <p className="text-muted text-center mt-4">
            Already have an account?{" "}
            <a href="https://trade-nest-zerodha-clone.vercel.app/login">
              Login
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;
