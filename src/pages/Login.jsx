
import { useState } from "react";
import { Link } from "react-router-dom";
import "../Auth.css";

function Login() {
  const [loginMode, setLoginMode] = useState("otp");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (loginMode === "otp") {
      if (!email.trim()) {
        setMessage("Please enter your email address.");
        return;
      }

      setMessage(
        "Email verified for the demo. OTP delivery will work after backend integration."
      );
    } else {
      if (!email.trim() || !password.trim()) {
        setMessage("Please enter your email and password.");
        return;
      }

      setMessage(
        "Login form validated. Real authentication will be enabled after backend integration."
      );
    }
  };

  const handleForgotPassword = () => {
    if (!email.trim()) {
      setMessage("Enter your email address first to reset your password.");
      return;
    }

    setMessage(
      "Password reset functionality will be connected after backend integration."
    );
  };

  return (
    <div className="auth-page login-page">

      {/* LEFT VISUAL PANEL */}
      <section className="auth-visual">
        <Link to="/" className="auth-brand visual-brand">
          PrepNexa <span>AI</span>
        </Link>

        <div className="visual-content">
          <div className="visual-icon">✦</div>

          <h1>
            Your Next Career
            <br />
            <span>Starts Here.</span>
          </h1>

          <p>
            Practice smarter, build confidence and get ready
            to achieve your career goals with AI-powered
            interview preparation.
          </p>

          <div className="visual-points">
            <div>✓ Personalized mock interviews</div>
            <div>✓ Resume-based preparation</div>
            <div>✓ Instant performance feedback</div>
          </div>
        </div>

        <div className="visual-footer">
          Practice Smarter. Perform Better. Get Hired.
        </div>
      </section>

      {/* RIGHT LOGIN PANEL */}
      <main className="auth-form-panel">

        <Link to="/" className="mobile-auth-brand">
          PrepNexa <span>AI</span>
        </Link>

        <div className="login-form-content">

          <div className="auth-heading">
            <h2>
              {loginMode === "otp"
                ? "Login using OTP"
                : "Login using Password"}
            </h2>

            <p>
              {loginMode === "otp"
                ? "We will send the OTP to your email address."
                : "Enter your email and password to continue."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="auth-field">
              <label htmlFor="login-email">Email Address</label>

              <input
                id="login-email"
                type="email"
                placeholder="yourname@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setMessage("");
                }}
                required
              />
            </div>

            {loginMode === "password" && (
              <div className="auth-field">
                <label htmlFor="login-password">Password</label>

                <div className="password-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            )}

            {loginMode === "otp" && otp && (
              <div className="auth-field">
                <label htmlFor="login-otp">Enter OTP</label>

                <input
                  id="login-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength="6"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
            )}

            {message && (
              <div className="auth-message" role="status">
                {message}
              </div>
            )}

            <button type="submit" className="auth-submit">
              {loginMode === "otp" ? "Get OTP" : "Login to Your Account"}
            </button>

          </form>

          <div className="auth-terms">
            By logging in, you agree to our
            <a href="#terms"> Terms of Service </a>
            and acknowledge you've read our
            <a href="#privacy"> Privacy Policy</a>.
          </div>

          <div className="auth-bottom-links">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="auth-text-button"
            >
              Forgot Password?
            </button>

            <button
              type="button"
              className="auth-text-button"
              onClick={() => {
                setLoginMode(
                  loginMode === "otp" ? "password" : "otp"
                );
                setMessage("");
                setOtp("");
              }}
            >
              {loginMode === "otp"
                ? "Login using Password"
                : "Login using OTP"}
            </button>
          </div>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Sign Up</Link>
          </p>

        </div>

        <footer className="auth-footer">
          © 2026 PrepNexa AI. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default Login;
