import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";

export const Navbar = ({ menu, setMenu }) => {
  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Shopper Logo" />
        <p>SHOPNEX</p>
      </div>

      <ul className="nav-menu">
        <li
          onClick={() => setMenu("shop")}
          className={menu === "shop" ? "active" : ""}
        >
          <Link to="/">Shop</Link>
        </li>
        <li
          onClick={() => setMenu("men")}
          className={menu === "men" ? "active" : ""}
        >
          <Link to="/mens">Men</Link>
        </li>
        <li
          onClick={() => setMenu("women")}
          className={menu === "women" ? "active" : ""}
        >
          <Link to="/womens">Women</Link>
        </li>
        <li
          onClick={() => setMenu("kid")}
          className={menu === "kid" ? "active" : ""}
        >
          <Link to="/kids">Kids</Link>
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/cart">
          <img src={cart_icon} alt="Cart" />
        </Link>
      </div>
    </div>
  );
};
