import React from "react";

interface ToggleButtonProps {
  isLoginView: boolean;
  onClick: () => void;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
  isLoginView,
  onClick,
}) => {
  return (
    <div
      onClick={(e) => {
        onClick();
      }}
      style={{
        width: "70px",
        height: "32px",
        cursor: "pointer",

        borderRadius: "50px",
        border: "1px solid black",
        outline: "none",
      }}
    >
      <div
        style={{
          height: "30px",
          width: "30px",
          background: isLoginView ? "green" : "#EE4B2B",
          borderRadius: "50%",
          outline: "none",
          transition: "all 0.2s ease-in-out",
          marginLeft: isLoginView ? "56%" : "0%",
        }}
      />
    </div>
  );
};
