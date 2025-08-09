import React from "react";
import SideMid from "./sideItems/SideMid";
import SideLower from "./sideItems/SideLower";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="side_header">
        <h3>Your Library</h3>
        <div className="header_icon">
          <i className="fa-regular fa-plus"></i>
        </div>
      </div>
      <SideMid/>
      <SideLower/>
    </div>
  );
};

export default Sidebar;
