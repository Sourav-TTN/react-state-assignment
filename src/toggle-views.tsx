import React, { useState } from "react";
import { ToggleButton } from "./toggle-button";

const ToggleView = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  return (
    <div style={{ marginTop: "2rem" }}>
      <ToggleButton
        isLoginView={isLoginView}
        onClick={() => setIsLoginView((prev) => !prev)}
      />
        <div style={{marginTop: "2rem"}}></div>
      {isLoginView ? <p>Login</p> : <p>Logout</p>}
    </div>
  );
};

export default ToggleView;
