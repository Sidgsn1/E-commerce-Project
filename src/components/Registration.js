import React from "react";

const registerImg = new URL("../assets/registration.png", import.meta.url).href;
const Registration = () => {

  return (
    <div className="registration-pg">

      {/* left illustration section */}
      <div className="registration-left">
        <img src={registerImg} alt="registration-illustration" />
        <div className="auth-steps">

            <div className="step active">
                <div className="circle"></div>
                <p>Sign Up</p>
            </div>

            <div className="line"></div>

            <div className="step">
                <div className="circle"></div>
                <p>Verify</p>
            </div>

            <div className="line"></div>

            <div className="step">
                <div className="circle"></div>
                <p>Login</p>
            </div>

            <div className="line"></div>

            <div className="step">
                <div className="circle"></div>
                <p>Welcome</p>
            </div>

        </div>
      </div>

      {/* right form section */}
      <div className="registration-right">

        <div className="registration-header">
          <h1>Create an Account</h1>
          <p>Sign up to start shopping</p>
        </div>

        <form className="registration-form">

          <div className="form-group">
            <label htmlFor="name">Full Name:</label>
            <input type="text" id="name" placeholder="Full Name" />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" placeholder="Email Address" />
          </div>

          <div className="form-group">
            <label htmlFor="pass">Password:</label>
            <input type="password" id="pass" placeholder="Password" />
          </div>

          <div className="form-group">
            <label htmlFor="c-pass">Confirm Password:</label>
            <input type="password" placeholder="Confirm Password" />
          </div>

          <button className="register-btn">
            Sign Up
          </button>

        </form>

        <div className="registration-footer">
          <p>
            Already have an account? <span>Login</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Registration;