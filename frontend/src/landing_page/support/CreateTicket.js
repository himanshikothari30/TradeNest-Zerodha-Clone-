
import React from "react";

function CreateTicket() {
  const categories = [
    "Account Opening",
    "Your Zerodha Account",
    "Kite",
    "Funds",
    "Console",
    "Coin",
  ];

  const links = [
    "Track account opening",
    "Track segment activation",
    "Intraday margins",
    "Kite user manual",
    "Learn how to create a ticket",
  ];

  return (
    <div className="container mt-5">
      <div className="row">

        {/* Left Section */}
        <div className="col-md-8">

          <div className="accordion" id="supportAccordion">

            {categories.map((category, index) => (
              <div className="accordion-item mb-4" key={index}>

                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#category${index}`}
                  >
                    {category}
                  </button>
                </h2>

                <div
                  id={`category${index}`}
                  className="accordion-collapse collapse"
                  data-bs-parent="#supportAccordion"
                >
                  <div className="accordion-body">
                    <a href="#">Frequently asked questions</a>
                    <p className="mt-3">
                      Find answers and help related to {category}.
                    </p>
                  </div>
                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Right Section */}
        <div className="col-md-4">

          <div
            className="p-4 mb-4"
            style={{
              backgroundColor: "#fff4e5",
              borderLeft: "8px solid orange",
            }}
          >
            <ul>
              <li className="mb-3">
                <a href="#">Adjustment of F&O contracts of IOC due to dividend</a>
              </li>

              <li>
                <a href="#">Open Market Buybacks - December 2026</a>
              </li>
            </ul>
          </div>

          <div className="border">

            <div className="p-3 bg-light">
              <h5 className="mb-0">Quick links</h5>
            </div>

            {links.map((link, index) => (
              <div className="p-3 border-top" key={index}>
                <a href="#">
                  {index + 1}. {link}
                </a>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default CreateTicket;
