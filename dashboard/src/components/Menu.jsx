
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
     <img
  src="/media/images/logo.svg"
  alt="Logo"
  style={{ width: "70px", height: "50px" }}
/>

      <div className="menus">
        <ul>
          {[
            ["Dashboard", "/", 0],
            ["Orders", "/orders", 1],
            ["Holdings", "/holdings", 2],
            ["Positions", "/positions", 3],
            ["Funds", "/funds", 4],
            ["Apps", "/apps", 6],
          ].map(([name, path, index]) => (
            <li key={name}>
              <Link
                style={{ textDecoration: "none" }}
                to={path}
                onClick={() => handleMenuClick(index)}
              >
                <p className={selectedMenu === index ? activeMenuClass : menuClass}>
                  {name}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
