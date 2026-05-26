import React, { useState } from "react";
import { loginServ } from "../../services/authentication.services";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useGlobalState } from "../../GlobalProvider";

function Login() {
  const { setGlobalState } = useGlobalState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Enter a valid email address";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const response = await loginServ({ email, password });
      if (response?.data?.statusCode == "200") {
        toast.success(response?.data?.message || "Login successful!");
        localStorage.setItem("token", JSON.stringify(response?.data?.data?.token));
        localStorage.setItem("acediva_user", JSON.stringify(response?.data?.data));
        setGlobalState({
          token: response?.data?.data?.token,
          user: response?.data?.data,
        });
      } else {
        toast.error(response?.data?.message || "Login failed. Please try again.");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Invalid credentials. Please try again."
      );
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        .fyt-login-page {
          min-height: 100vh;
          background: #f0fdfa;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .fyt-login-box {
          width: 100%;
          max-width: 400px;
        }

        .fyt-login-logo {
          text-align: center;
          margin-bottom: 24px;
        }

        .fyt-login-logo-wrap {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .fyt-login-logo-icon {
          width: 54px;
          height: 54px;
          background: #14b8a6;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }

        .fyt-login-logo-name {
          font-size: 18px;
          font-weight: 600;
          color: #134e4a;
          letter-spacing: -0.2px;
        }

        .fyt-login-logo-name span {
          color: #14b8a6;
        }

        .fyt-login-card {
          background: #fff;
          border: 0.5px solid #ccfbf1;
          border-radius: 12px;
          overflow: hidden;
        }

        .fyt-login-card-head {
          background: #14b8a6;
          padding: 20px 24px 16px;
        }

        .fyt-login-card-head h4 {
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 3px 0;
        }

        .fyt-login-card-head p {
          color: rgba(255,255,255,0.75);
          font-size: 13px;
          margin: 0;
        }

        .fyt-login-card-body {
          padding: 24px;
        }

        .fyt-login-field {
          margin-bottom: 16px;
        }

        .fyt-login-field label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: #0f766e;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .fyt-login-input-wrap {
          position: relative;
        }

        .fyt-login-input {
          width: 100%;
          height: 38px;
          border: 0.5px solid #ccfbf1;
          border-radius: 8px;
          padding: 0 12px;
          font-size: 13px;
          color: #134e4a;
          background: #f8fffe;
          outline: none;
          transition: border-color 0.15s;
          box-sizing: border-box;
          font-family: inherit;
        }

        .fyt-login-input:focus {
          border-color: #14b8a6;
          box-shadow: 0 0 0 3px rgba(20,184,166,0.10);
        }

        .fyt-login-input.fyt-err {
          border-color: #fca5a5;
        }

        .fyt-login-input::placeholder {
          color: #a8bfbd;
        }

        .fyt-login-pw-toggle {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #94a3b8;
          font-size: 15px;
          padding: 0;
          line-height: 1;
        }

        .fyt-login-pw-toggle:hover {
          color: #14b8a6;
        }

        .fyt-login-errmsg {
          font-size: 12px;
          color: #dc2626;
          margin-top: 5px;
        }

        .fyt-login-btn {
          width: 100%;
          height: 40px;
          border-radius: 8px;
          border: none;
          background: #14b8a6;
          color: #fff;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          margin-top: 4px;
          transition: background 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: inherit;
        }

        .fyt-login-btn:hover:not(:disabled) {
          background: #0f766e;
        }

        .fyt-login-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .fyt-login-spinner {
          width: 15px;
          height: 15px;
          border: 2px solid rgba(255,255,255,0.35);
          border-top-color: #fff;
          border-radius: 50%;
          animation: fyt-spin 0.7s linear infinite;
        }

        @keyframes fyt-spin {
          to { transform: rotate(360deg); }
        }

        .fyt-login-footer {
          text-align: center;
          margin-top: 18px;
          font-size: 12px;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .fyt-login-dot {
          width: 6px;
          height: 6px;
          background: #14b8a6;
          border-radius: 50%;
          animation: fyt-pulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }

        @keyframes fyt-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>

      <div className="fyt-login-page">
        <div className="fyt-login-box">

          {/* Logo */}
          <div className="fyt-login-logo">
            <div className="fyt-login-logo-wrap">
              <div className="fyt-login-logo-icon">📋</div>
              <div className="fyt-login-logo-name">
                File<span>YourTax</span>
              </div>
            </div>
          </div>

          {/* Card */}
          <div className="fyt-login-card">
            <div className="fyt-login-card-head">
              <h4>Admin Login</h4>
              <p>Enter your credentials to access the dashboard</p>
            </div>

            <div className="fyt-login-card-body">
              <form onSubmit={handleSubmit} noValidate>

                <div className="fyt-login-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    className={`fyt-login-input${errors.email ? " fyt-err" : ""}`}
                    placeholder="admin@fileyourtax.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: "" })); }}
                    autoComplete="email"
                    autoFocus
                  />
                  {errors.email && <div className="fyt-login-errmsg">⚠ {errors.email}</div>}
                </div>

                <div className="fyt-login-field">
                  <label>Password</label>
                  <div className="fyt-login-input-wrap">
                    <input
                      type={showPassword ? "text" : "password"}
                      className={`fyt-login-input${errors.password ? " fyt-err" : ""}`}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: "" })); }}
                      autoComplete="current-password"
                      style={{ paddingRight: "36px" }}
                    />
                    <button
                      type="button"
                      className="fyt-login-pw-toggle"
                      onClick={() => setShowPassword(v => !v)}
                      tabIndex={-1}
                    >
                      {showPassword ? "🙈" : "👁"}
                    </button>
                  </div>
                  {errors.password && <div className="fyt-login-errmsg">⚠ {errors.password}</div>}
                </div>

                <button type="submit" className="fyt-login-btn" disabled={loading}>
                  {loading
                    ? <><div className="fyt-login-spinner" /> Signing in...</>
                    : "Login"
                  }
                </button>

              </form>
            </div>
          </div>

          {/* Footer */}
          <div className="fyt-login-footer">
            <div className="fyt-login-dot" />
            Authorized personnel only
          </div>

        </div>
      </div>
    </>
  );
}

export default Login;