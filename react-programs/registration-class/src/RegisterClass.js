import React, { Component } from "react";

class RegisterClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${this.state.name}\nEmail: ${this.state.email}`);
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Registration Form (Class Component)</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={this.state.name}
            onChange={this.handleChange}
            style={{ margin: "8px", padding: "8px" }}
          />
          <br />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={this.state.email}
            onChange={this.handleChange}
            style={{ margin: "8px", padding: "8px" }}
          />
          <br />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={this.state.password}
            onChange={this.handleChange}
            style={{ margin: "8px", padding: "8px" }}
          />
          <br />
          <button type="submit" style={{ padding: "8px 16px" }}>
            Register
          </button>
        </form>
      </div>
    );
  }
}

export default RegisterClass;
