import React from "react";

const SideMid = () => {
  return (
    <div className="side_mid">
      <div className="mid_box1">
        <span id="mid_span">Create your first playlist</span>
        <span id="mid_span2">it's easy we'll help you</span>
        <div className="mid_box1_btn">
          <button>Create Playlist</button>
        </div>
      </div>

      <div className="mid_box2">
        <span id="mid_box2_span">Let's find some podcasts to follow</span>
        <span id="mid_box2_span2">We'll keep you updated on new episodes</span>
        <div className="mid_box2_btn">
          <button>Browse podcasts</button>
        </div>
      </div>
    </div>
  );
};

export default SideMid;
