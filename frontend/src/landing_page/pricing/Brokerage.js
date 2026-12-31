
import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">

        {/* Brokerage Calculator */}
        <div className="col-md-8 p-4">
          <a href="" style={{ textDecoration: "none" }}>
            <h3 className="fs-5">Brokerage calculator</h3>
          </a>

          <ul
            style={{
              textAlign: "left",
              lineHeight: "2.5",
              fontSize: "12px",
            }}
            className="text-muted"
          >
            <li>
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50
              + GST per order.
            </li>

            <li>Digital contract notes will be sent via e-mail.</li>

            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>

            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>

            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for
              equity (whichever is lower).
            </li>

            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        {/* List of Charges */}
        <div className="col-md-4 p-4">
          <a href="/pricing" style={{ textDecoration: "none" }}>
            <h3 className="fs-5">List of charges</h3>
          </a>

          <ul
            className="text-muted text-start"
            style={{
              fontSize: "13px",
              lineHeight: "2.5",
              listStyleType: "none",
              paddingLeft: "0",
            }}
          >
            <li>Account opening charges</li>
            <li>Annual Maintenance Charges (AMC)</li>
            <li>Equity delivery charges</li>
            <li>Intraday trading charges</li>
            <li>Futures and Options charges</li>
            <li>Other statutory charges</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Brokerage;
