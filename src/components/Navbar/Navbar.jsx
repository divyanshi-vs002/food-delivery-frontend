import React, {
  useContext,
  useState,
  useRef,
  useEffect,
} from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const profileRef = useRef(null);

  const { getTotalCartAmount, token, setToken } =
    useContext(StoreContext);
 const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/")
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      // console.log("Outside clicked");
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        //  console.log("Closing dropdown");
        setShowProfile(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <div className="navbar">
      <Link to="/">
        <img
          src={assets.logo}
          alt="logo"
          className="logo"
        />
      </Link>

      {/* Hamburger */}

      <div
        className={`menu-icon ${
          mobileMenu ? "open" : ""
        }`}
        onClick={() =>
          setMobileMenu(!mobileMenu)
        }
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu */}

      <ul
        className={`navbar-menu ${
          mobileMenu ? "active-menu" : ""
        }`}
      >
        <Link
          to="/"
          className={
            menu === "home" ? "active" : ""
          }
          onClick={() => {
            setMenu("home");
            setMobileMenu(false);
          }}
        >
          Home
        </Link>

        <a
          href="#explore-menu"
          className={
            menu === "menu" ? "active" : ""
          }
          onClick={() => {
            setMenu("menu");
            setMobileMenu(false);
          }}
        >
          Menu
        </a>

        <a
          href="#app-download"
          className={
            menu === "mobile-app"
              ? "active"
              : ""
          }
          onClick={() => {
            setMenu("mobile-app");
            setMobileMenu(false);
          }}
        >
          Mobile App
        </a>

        <a
          href="#contact-page"
          className={
            menu === "contact-us"
              ? "active"
              : ""
          }
          onClick={() => {
            setMenu("contact-us");
            setMobileMenu(false);
          }}
        >
          Contact Us
        </a>
      </ul>

      {/* Right Side */}

      <div className="navbar-right">
        <img
          src={assets.search_icon}
          alt="search"
        />

        <div className="navbar-search-icon">
          <Link to="/cart">
            <img
              src={assets.basket_icon}
              alt="cart"
            />
          </Link>

          <div
            className={
              getTotalCartAmount() === 0
                ? ""
                : "dot"
            }
          ></div>
        </div>

        {!token ? (
          <button
            onClick={() =>
              setShowLogin(true)
            }
          >
            Sign In
          </button>
        ) : (
          <div
            ref={profileRef}
            className="navbar-profile"
          >
            <img
              src={assets.profile_icon}
              alt="profile"
              onClick={() =>
                setShowProfile(!showProfile)
              }
            />

            <ul
              className={`nav-profile-dropdown ${
                showProfile ? "active" : ""
              }`}
            >
              <li
                onClick={() =>{
                   navigate("/myorders");
                  setShowProfile(false)
                }}
              >
                <img
                  src={assets.bag_icon}
                  alt=""
                />
                <p>Orders</p>
              </li>

              <hr />

              <li onClick={logout}>
                <img
                  src={assets.logout_icon}
                  alt=""
                />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;