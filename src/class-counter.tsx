import React from "react";

interface CounterProps {}

interface CounterState {
  count: number;
}

class Counter extends React.Component<CounterProps, CounterState> {
  constructor(props: CounterProps) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  handleClick() {
    let c = this.state.count + 1;
    console.log(c);
    this.setState({ count: c });
  }

  render(): React.ReactNode {
    return (
      <div>
        <p style={{ fontSize: "1.5rem" }}>{this.state.count}</p>
        <button
          style={{
            fontSize: "1.5rem",
            padding: "10px 25px",
            outline: "none",
            borderRadius: "10px",
          }}
          onClick={() => this.handleClick()}
        >
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
