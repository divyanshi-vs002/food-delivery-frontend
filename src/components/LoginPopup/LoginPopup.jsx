import React, { useContext, useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { toast } from "react-toastify";

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);

  const [currState, setCurrState] = useState("Sign Up");

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onLogin = async (event) => {
    event.preventDefault();

    let newUrl = url;

    if (currState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    try {
      const response = await axios.post(newUrl, data);

      console.log(response.data);

      if (response.data.success) {
        setToken(response.data.token);

        localStorage.setItem(
          "token",
          response.data.token
        );

        toast.success(
          currState === "Login"
            ? "Login Successful"
            : "Account Created Successfully"
        );

        setShowLogin(false);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("ERROR:", error);
      console.log(
        "SERVER RESPONSE:",
        error.response?.data
      );

      toast.error("Something went wrong");
    }
  };

  return (
    <div className="login-popup">
      <form
        className="login-popup-container"
        onSubmit={onLogin}
      >
        <div className="login-popup-title">
          <h2>{currState}</h2>

          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>

        <div className="login-popup-inputs">
          {currState === "Login" ? null : (
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={data.name}
              onChange={onChangeHandler}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={data.email}
            onChange={onChangeHandler}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={onChangeHandler}
            required
          />
        </div>

        <button type="submit">
          {currState === "Sign Up"
            ? "Create Account"
            : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />

          <p>
            By continuing, I agree to the terms of use &
            privacy policy.
          </p>
        </div>

        {currState === "Login" ? (
          <p className="login-popup-text">
            Create a new account?{" "}
            <span
              onClick={() =>
                setCurrState("Sign Up")
              }
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="login-popup-text">
            Already have an account?{" "}
            <span
              onClick={() =>
                setCurrState("Login")
              }
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;