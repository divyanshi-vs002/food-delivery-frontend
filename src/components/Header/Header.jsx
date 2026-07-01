import React from "react";
import "./Header.css";
const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Fresh Food Delivered Fast</h2>
        <p>
          Explore a wide range of delicious meals prepared with fresh
          ingredients and delivered right to your doorstep.
        </p>

        <button className="order-btn">Order Now</button>
      </div>
    </div>
  );
};

export default Header;
