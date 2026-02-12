import React from "react";

interface ButtonProps {
  text: string;
}

interface ButtonState {
  text: string;
}

class Button extends React.Component<ButtonProps, ButtonState> {
  constructor(props: ButtonProps) {
    super(props);
    this.state = {
      text: props.text,
    };
  }

  render(): React.ReactNode {
    return (
      <div>
        <button
          style={{
            fontSize: "1.5rem",
            padding: "10px 25px",
            outline: "none",
            borderRadius: "10px",
          }}
          onMouseOver={(e: React.MouseEvent<HTMLButtonElement>) => {}}
          onClick={() => console.log("Clicked")}
        >
          {this.state.text}
        </button>
      </div>
    );
  }
}

export default Button;
