import React from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useUser();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Mini E-Commerce
      </Link>

      <div className="navbar-right">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/cart" className="nav-link cart-link">
          Cart
        </Link>

        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <Link to="/edit-profile">Edit Profile</Link> 
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-link">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
