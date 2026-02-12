import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((c) => c + 1);
  };

  const handleDecrement = () => {
    setCount((c) => c - 1);
  };

  return (
    <div>
      <p style={{ fontSize: "1.5rem" }}>{count}</p>
      <button
        style={{
          fontSize: "1.5rem",
          padding: "10px 25px",
          outline: "none",
          borderRadius: "10px",
        }}
        onClick={() => handleIncrement()}
      >
        Increment
      </button>
      <button
        style={{
          fontSize: "1.5rem",
          padding: "10px 25px",
          outline: "none",
          borderRadius: "10px",
          marginLeft: "3rem"
        }}
        onClick={() => handleDecrement()}
      >
        Decrement
      </button>
    </div>
  );
}

export default Counter;
