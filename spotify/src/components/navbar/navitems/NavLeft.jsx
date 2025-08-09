import React from "react";

const NavLeft = () => {
  return (
    <div className="navleft">
      <div id="logo">
        <i className="fa-brands fa-spotify"></i>
      </div>

      <div id="home">
        <svg
          data-encore-id="icon"
          role="img"
          aria-hidden="true"
          className="e-9911-icon e-9911-baseline"
          viewBox="0 0 24 24"
        >
          <path d="M13.5 1.515a3 3 0 0 0-3 0L3 5.845a2 2 0 0 0-1 1.732V21a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h4v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7.577a2 2 0 0 0-1-1.732l-7.5-4.33z"></path>
        </svg>
      </div>
      <div className="content">
        <div className="icon">
          <i className="fa-solid fa-magnifying-glass"></i>
          <p>What do you want to play?</p>
        </div>
        <div id="rightsearch">
          <svg
            data-encore-id="icon"
            role="img"
            aria-hidden="true"
            className="e-9911-icon e-9911-baseline"
            viewBox="0 0 24 24"
          >
            <path d="M15 15.5c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"></path>
            <path d="M1.513 9.37A1 1 0 0 1 2.291 9h19.418a1 1 0 0 1 .979 1.208l-2.339 11a1 1 0 0 1-.978.792H4.63a1 1 0 0 1-.978-.792l-2.339-11a1 1 0 0 1 .201-.837zM3.525 11l1.913 9h13.123l1.913-9H3.525zM4 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4h-2V3H6v3H4V2z"></path>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default NavLeft;
