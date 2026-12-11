

import { useState } from "react";
import { Link } from "react-router-dom";
import "../Auth.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Password and Confirm Password do not match.");
      return;
    }

    setMessage(
      "Registration form validated successfully. Backend account creation will be connected later."
    );
  };

  const handleGoogleSignup = () => {
    setMessage(
      "Google authentication will be enabled after backend integration."
    );
  };

  return (
    <div className="auth-page signup-page">

      {/* SIGN UP NAVBAR */}
      <header className="signup-navbar">
        <Link to="/" className="auth-brand">
          PrepNexa <span>AI</span>
        </Link>
      </header>

      {/* SIGN UP FORM */}
      <main className="signup-main">

        <section className="signup-card">

          {/* HEADING */}
          <div className="signup-heading">
            <h1>Sign Up</h1>
            <p>Create your account to get started.</p>
          </div>

          {/* GOOGLE SIGN UP */}
          <button
            type="button"
            className="google-signup"
            onClick={handleGoogleSignup}
          >
            <svg
              className="google-icon"
              viewBox="0 0 48 48"
              width="21"
              height="21"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15z"
              />

              <path
                fill="#34A853"
                d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44z"
              />

              <path
                fill="#FBBC05"
                d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.2H5.8a20 20 0 0 0 0 17.6l6.8-5.2z"
              />

              <path
                fill="#EA4335"
                d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.2 29.5 4 24 4A20 20 0 0 0 5.8 15.2l6.8 5.2c1.6-4.8 6.1-8.3 11.4-8.3z"
              />
            </svg>

            CONTINUE WITH GOOGLE
          </button>

          {/* DIVIDER */}
          <div className="signup-divider">
            <span>OR</span>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* FIRST NAME AND LAST NAME */}
            <div className="signup-two-columns">

              <div className="auth-field">
                <label htmlFor="firstName">First Name</label>

                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="lastName">Last Name</label>

                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            {/* EMAIL */}
            <div className="auth-field">
              <label htmlFor="signup-email">Email</label>

              <input
                id="signup-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* PASSWORD AND CONFIRM PASSWORD */}
            <div className="signup-two-columns">

              <div className="auth-field">
                <label htmlFor="signup-password">Password</label>

                <div className="password-wrapper">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength="8"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? "Hide" : "👁"}
                  </button>
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>

                <div className="password-wrapper">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? "Hide" : "👁"}
                  </button>
                </div>
              </div>

            </div>

            {/* MESSAGE */}
            {message && (
              <div className="auth-message" role="status">
                {message}
              </div>
            )}

            {/* SUBMIT */}
            <button type="submit" className="signup-submit">
              SIGN UP →
            </button>

          </form>

          {/* LOGIN LINK */}
          <p className="auth-switch signup-switch">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </p>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="signup-footer">
        © 2026 PrepNexa AI. All rights reserved.
      </footer>

    </div>
  );
}

export default Register;
