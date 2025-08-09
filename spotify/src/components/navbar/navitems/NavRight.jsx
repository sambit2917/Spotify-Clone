import React from "react";

const NavRight = () => {
  return (
    <div className="navright">
      <div className="right_para">
        <p id="p1">Premium</p>
        <p id="p2">Support</p>
        <p id="p3">Download</p>
      </div>
      <p id="line"></p>
      <div className="login">
        <div className="down">
          <i className="fa-solid fa-circle-arrow-down"></i>
          <p>Install App</p>
          <p>Sign up</p>
        </div>
        <div className="login_btn">
          <button>Log in</button>
        </div>
      </div>
    </div>
  );
};

export default NavRight;
