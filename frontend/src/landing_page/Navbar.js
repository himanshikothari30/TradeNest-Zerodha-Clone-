

import React from "react";
import { Link } from "react-router-dom";    

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md bg-white border-bottom">
      <div className="container">

        {/* Logo - Left */}
        <Link className="navbar-brand" to="/">
          <img
            src="/media/images/logo.svg"
            alt="Trader's Logo"
            style={{ width: "300px" }}
          />
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Right Side Navbar */}
        <div className="collapse navbar-collapse" id="navbarContent">

          <form className="d-flex align-items-center ms-auto">

            <ul className="navbar-nav align-items-md-center">

              <li className="nav-item">
                <Link className="nav-link" to="/signup">
                  Signup
                </Link>
              </li>
             <li className="nav-item">
  <Link className="nav-link" to="/login">
    Login
  </Link>
</li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/products">
                  Products
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/pricing">
                  Pricing
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/support">
                  Support
                </Link>
              </li>

            </ul>

            {/* Hamburger Icon */}
            <button
              className="btn border-0 ms-3"
              type="button"
              aria-label="Menu"
            >
              <i className="fa-solid fa-bars fa-lg"></i>
            </button>

          </form>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
