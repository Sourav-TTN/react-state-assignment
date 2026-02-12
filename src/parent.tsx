import React, { useState } from "react";

const Parent = () => {
  const [msg, setMsg] = useState("Hi");
  return <div>
    <p style={{ fontSize: "1.5rem" }}>{msg}</p>
  </div>;
};

export default Parent;
