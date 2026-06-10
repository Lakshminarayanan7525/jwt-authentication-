import React, { useState, useEffect } from "react";
import { login, register, logout, getCurrentUser, fetchProtectedData } from "./authService";
import { jwtDecode } from 'jwt-decode';
import { inspectToken } from './utils/tokenUtils';

function App() {
  const [user, setUser] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [showToken, setShowToken] = useState(false);
  const [tokenData, setTokenData] = useState(null);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [protectedContent, setProtectedContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const sessionUser = getCurrentUser();
    if (sessionUser) setUser(sessionUser);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); setMessage(""); setIsLoading(true);
    try {
      const loggedInUser = await login(username, password);
      setUser(loggedInUser);
      clearForms();
      setMessage("Welcome back! Authentication successful.");
    } catch (err) { setError(err.message); }
    finally { setIsLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(""); setMessage(""); setIsLoading(true);
    try {
      const res = await register(username, email, password);
      setMessage(res.message || "Account created! Please sign in.");
      setIsRegistering(false);
      clearForms();
    } catch (err) { setError(err.message); }
    finally { setIsLoading(false); }
  };

const handleLogout = async () => {
    setIsLoading(true);
    setError("");
    try {
      // This calls the logout function from authService, 
      // which should trigger your backend /api/auth/signout endpoint
      await logout(); 
      setUser(null);
      setProtectedContent("");
      setMessage("Session terminated securely.");
    } catch (err) {
      console.error("Logout failed:", err);
      // Even if the server fails, we clear local storage so the user isn't stuck
      setUser(null);
      setMessage("Signed out locally.");
    } finally {
      setIsLoading(false);
    }
  };
  const handleInspectToggle = () => {
    if (!showToken) {
      // Use the imported utility
      const data = inspectToken(getCurrentUser()?.accessToken);
      setTokenData(data);
    }
    setShowToken(!showToken);
  };
  const loadUserData = async () => {
    setIsLoading(true);
    try {
      const data = await fetchProtectedData("http://localhost:8082/api/test/user");
      setProtectedContent(data);
      setMessage("Secure data retrieved successfully!");
    } catch (err) { setError("Failed to fetch: " + err.message); }
    finally { setIsLoading(false); }
  };

  const clearForms = () => { setUsername(""); setEmail(""); setPassword(""); };

  const isDark = theme === "dark";

  const bgColor = isDark 
    ? "linear-gradient(135deg, #100b26 0%, #080514 100%)" 
    : "linear-gradient(135deg, #ffedd5 0%, #fae8ff 50%, #e0e7ff 100%)";
  const cardBg = isDark ? "rgba(22, 13, 43, 0.85)" : "#ffffff";
  const textColor = isDark ? "#f8fafc" : "#0f172a";
  const textMuted = isDark ? "#cbd5e1" : "#64748b";
  const borderColor = isDark ? "rgba(255, 255, 255, 0.1)" : "#e2e8f0";
  const inputBg = isDark ? "rgba(15, 10, 30, 0.8)" : "#f8fafc";
  const primaryColor = "#a855f7";

  return (
    <div style={{
      minHeight: "100vh",
      background: bgColor,
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
    }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
          * { margin: 0; padding: 0; box-sizing: border-box; }
          
          .card {
            animation: fadeIn 0.4s ease-out;
          }
          
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .btn-primary {
            background: ${primaryColor};
            transition: all 0.2s ease;
            cursor: pointer;
          }
          
          .btn-primary:hover:not(:disabled) {
            background: #9333ea;
            transform: translateY(-2px);
          }
          
          .btn-primary:active:not(:disabled) {
            transform: translateY(0);
          }
          
          .input-field {
            transition: all 0.2s ease;
            outline: none;
          }
          
          .input-field:focus {
            border-color: ${primaryColor} !important;
            box-shadow: 0 0 0 4px rgba(168, 85, 247, 0.2);
          }
          
          .link-hover {
            transition: color 0.2s ease;
            cursor: pointer;
          }
          
          .link-hover:hover {
            color: ${primaryColor} !important;
          }
          
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          
          input::-ms-reveal,
          input::-ms-clear {
            display: none;
          }
        `}
      </style>

      {/* MAIN CARD */}
      <div className="card" style={{
        display: "flex",
        maxWidth: "1200px",
        width: "100%",
        minHeight: "min(800px, 90vh)",
        background: cardBg,
        borderRadius: "36px",
        overflow: "hidden",
        backdropFilter: isDark ? "blur(20px)" : "none",
        boxShadow: isDark 
          ? "0 30px 60px -15px rgba(0,0,0,0.5)" 
          : "0 30px 60px -15px rgba(0,0,0,0.15)",
      }}>

        {/* LEFT PANEL */}
        <div style={{
          width: "520px",
          background: "linear-gradient(135deg, #8b5cf6 0%, #f97316 100%)",
          padding: "40px 36px",
          display: "flex",
          flexDirection: "column",
        }}>
          
          {/* Logo */}
          <div style={{ marginBottom: "32px" }}>
            <div style={{
              width: "80px",
              height: "80px",
              background: "rgba(255, 255, 255, 0.25)",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
              backdropFilter: "blur(10px)",
            }}>
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="1.5" fill="rgba(255,255,255,0.1)" />
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="1.5" />
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="1.5" />
              </svg>
            </div>
            <h1 style={{
              fontSize: "48px",
              fontWeight: "800",
              color: "white",
              marginBottom: "10px",
              letterSpacing: "-0.5px",
            }}>AuthNexus</h1>
            <p style={{
              fontSize: "17px",
              color: "rgba(255, 255, 255, 0.9)",
              lineHeight: "1.5",
            }}>Enterprise JWT Authentication Platform</p>
          </div>

          {/* Features */}
          <div style={{ flex: 1 }}>
            <p style={{
              fontSize: "14px",
              fontWeight: "700",
              letterSpacing: "1.5px",
              color: "rgba(255, 255, 255, 0.85)",
              marginBottom: "20px",
              textTransform: "uppercase",
            }}>Security Features</p>
            
            {[
              "JWT Token-based Authentication",
              "Secure Password Hashing (BCrypt)",
              "Role-based Access Control (RBAC)",
              "MySQL Relational Identity Persistence"
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "18px",
              }}>
                <div style={{
                  width: "28px",
                  height: "28px",
                  background: "rgba(255, 255, 255, 0.2)",
                  borderRadius: "7px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}>✓</div>
                <span style={{
                  fontSize: "17px",
                  color: "#ffffff",
                  fontWeight: "500",
                }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div style={{
            display: "flex",
            gap: "56px",
            paddingTop: "24px",
            marginTop: "auto",
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
          }}>
            <div>
              <div style={{ fontSize: "38px", fontWeight: "800", color: "#ffffff" }}>256-bit</div>
              <div style={{ fontSize: "13px", color: "rgba(255, 255, 255, 0.8)", marginTop: "6px", letterSpacing: "1px", fontWeight: "500" }}>ENCRYPTION</div>
            </div>
            <div>
              <div style={{ fontSize: "38px", fontWeight: "800", color: "#ffffff" }}>99.9%</div>
              <div style={{ fontSize: "13px", color: "rgba(255, 255, 255, 0.8)", marginTop: "6px", letterSpacing: "1px", fontWeight: "500" }}>UPTIME SLA</div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{
          flex: 1,
          padding: "44px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          background: cardBg,
        }}>

          {/* Theme Toggle */}
          <div style={{
            position: "absolute",
            top: "32px",
            right: "40px",
            display: "flex",
            gap: "12px",
          }}>
            <button
              onClick={() => setTheme("light")}
              style={{
                padding: "10px 28px",
                borderRadius: "36px",
                border: `1.5px solid ${borderColor}`,
                background: !isDark ? primaryColor : "transparent",
                color: !isDark ? "white" : textMuted,
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              style={{
                padding: "10px 28px",
                borderRadius: "36px",
                border: `1.5px solid ${borderColor}`,
                background: isDark ? primaryColor : "transparent",
                color: isDark ? "white" : textMuted,
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Dark
            </button>
          </div>

          {/* Error/Success */}
          {error && (
            <div style={{
              padding: "16px 20px",
              borderRadius: "14px",
              marginBottom: "32px",
              fontSize: "15px",
              background: "#fef2f2",
              color: "#dc2626",
              border: "1px solid #fecaca",
            }}>
              ⚠️ {error}
            </div>
          )}
          
          {message && (
            <div style={{
              padding: "16px 20px",
              borderRadius: "14px",
              marginBottom: "32px",
              fontSize: "15px",
              background: "#ecfdf5",
              color: "#059669",
              border: "1px solid #a7f3d0",
            }}>
              ✓ {message}
            </div>
          )}

          {!user ? (
            <>
              {/* Header */}
              <div style={{ marginBottom: "28px" }}>
                <h2 style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  color: textColor,
                  marginBottom: "8px",
                  letterSpacing: "-0.5px",
                }}>
                  {isRegistering ? "Create Account" : "Welcome Back"}
                </h2>
                <p style={{
                  fontSize: "16px",
                  color: textMuted,
                }}>
                  Sign in to access your dashboard
                </p>
              </div>

              {/* Form */}
              <form onSubmit={isRegistering ? handleRegister : handleLogin}>
                <div style={{ marginBottom: "20px" }}>
                  <label style={{
                    display: "block",
                    fontSize: "15px",
                    fontWeight: "600",
                    color: textColor,
                    marginBottom: "6px",
                  }}>Username</label>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="input-field"
                    style={{
                      width: "100%",
                      padding: "18px 24px",
                      borderRadius: "14px",
                      fontSize: "18px",
                      background: inputBg,
                      border: `1.5px solid ${borderColor}`,
                      color: textColor,
                    }}
                  />
                </div>

                {isRegistering && (
                  <div style={{ marginBottom: "20px" }}>
                    <label style={{
                      display: "block",
                      fontSize: "15px",
                      fontWeight: "600",
                      color: textColor,
                      marginBottom: "6px",
                    }}>Email</label>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="input-field"
                      style={{
                        width: "100%",
                        padding: "18px 24px",
                        borderRadius: "14px",
                        fontSize: "18px",
                        background: inputBg,
                        border: `1.5px solid ${borderColor}`,
                        color: textColor,
                      }}
                    />
                  </div>
                )}

                <div style={{ marginBottom: "24px" }}>
                  <label style={{
                    display: "block",
                    fontSize: "15px",
                    fontWeight: "600",
                    color: textColor,
                    marginBottom: "6px",
                  }}>Password</label>
                  <div style={{ position: "relative" }}>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="input-field"
                      style={{
                        width: "100%",
                        padding: "18px 64px 18px 24px",
                        borderRadius: "14px",
                        fontSize: "18px",
                        background: inputBg,
                        border: `1.5px solid ${borderColor}`,
                        color: textColor,
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "16px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        color: textMuted,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "8px",
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary"
                  style={{
                    width: "100%",
                    padding: "18px",
                    color: "white",
                    border: "none",
                    borderRadius: "14px",
                    fontWeight: "700",
                    fontSize: "18px",
                    cursor: "pointer",
                    opacity: isLoading ? 0.7 : 1,
                  }}
                >
                  {isLoading && (
                    <span style={{
                      display: "inline-block",
                      width: "18px",
                      height: "18px",
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "white",
                      borderRadius: "50%",
                      animation: "spin 0.6s linear infinite",
                      marginRight: "10px",
                    }} />
                  )}
                  {isRegistering ? "Create Account" : "Sign In"}
                </button>
              </form>

              {/* Links */}
              <div style={{ marginTop: "32px", textAlign: "center" }}>
                <button
                  onClick={() => { setIsRegistering(!isRegistering); setError(""); setMessage(""); }}
                  className="link-hover"
                  style={{
                    background: "none",
                    border: "none",
                    color: primaryColor,
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  {isRegistering ? "← Back to Sign In" : "Need an account? Create one"}
                </button>
              </div>

              <div style={{ marginTop: "16px", textAlign: "center" }}>
                <a href="#" className="link-hover" style={{
                  color: textMuted,
                  fontSize: "15px",
                  textDecoration: "none",
                }}>
                  Forgot your password?
                </a>
              </div>
            </>
          ) : (
            /* Dashboard View */
            <>
              {/* Profile */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                marginBottom: "40px",
                paddingBottom: "28px",
                borderBottom: `1.5px solid ${borderColor}`,
              }}>
                <div style={{
                  width: "80px",
                  height: "80px",
                  background: primaryColor,
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <div>
                  <h3 style={{
                    fontSize: "28px",
                    fontWeight: "700",
                    color: textColor,
                    marginBottom: "6px",
                  }}>Welcome, {user.username}</h3>
                  <p style={{ fontSize: "17px", color: textMuted }}>Authenticated User</p>
                </div>
              </div>

              {/* User Info */}
              <div style={{
                background: isDark ? "#0f172a" : "#f8fafc",
                borderRadius: "20px",
                padding: "28px",
                marginBottom: "32px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "600", color: textMuted }}>User ID</span>
                  <span style={{ fontSize: "17px", fontWeight: "600", color: textColor }}>{user.id}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "600", color: textMuted }}>Email</span>
                  <span style={{ fontSize: "17px", color: textColor }}>{user.email}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "16px", fontWeight: "600", color: textMuted }}>Roles</span>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {user.roles.map(role => (
                      <span key={role} style={{
                        padding: "6px 16px",
                        background: "rgba(168, 85, 247, 0.15)",
                        borderRadius: "24px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: primaryColor,
                      }}>{role}</span>
                    ))}
                  </div>
                </div>
              </div>
              {/* Inspect Token */}
              
              <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: `1px solid ${borderColor}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                  <h4 style={{ margin: 0 , color: "white"}}>Token Inspector</h4>
                  <button 
                    onClick={handleInspectToggle} 
                    style={{ padding: "6px 12px", background: showToken ? "#475569" : primaryColor, color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px" }}>
                    {showToken ? "Hide Details" : "Inspect Token"}
                  </button>
                </div>
                {showToken &&(
                  <pre style={{
                    background: isDark ? "#000000" : "#f1f5f9",
                    color: isDark ? "#22c55e" : "#1e293b",
                    padding: "16px",
                    borderRadius: "12px",
                    marginBottom:"30px",
                    fontSize: "13px",
                    overflowX: "auto",
                    border: `1px solid ${borderColor}`,
                    marginTop: "10px"

                  }}>
                    {tokenData ? JSON.stringify(tokenData, null, 2) : "No token data found."}
                  </pre>
                )}
                

              </div>

              {/* Actions */}
              <button
                onClick={loadUserData}
                disabled={isLoading}
                className="btn-primary"
                style={{
                  width: "100%",
                  padding: "16px",
                  color: "white",
                  border: "none",
                  borderRadius: "14px",
                  fontWeight: "700",
                  fontSize: "17px",
                  marginBottom: "16px",
                  cursor: "pointer",
                }}
              >
                Fetch Protected Data
              </button>

              {protectedContent && (
                <div style={{
                  padding: "16px",
                  borderRadius: "14px",
                  marginBottom: "16px",
                  fontSize: "15px",
                  background: "rgba(168, 85, 247, 0.15)",
                  color: primaryColor,
                  border: `1px solid ${borderColor}`,
                }}>
                  ✓ {protectedContent}
                </div>
              )}

              <button
                onClick={handleLogout}
                style={{
                  width: "100%",
                  padding: "16px",
                  background: "transparent",
                  border: `1.5px solid ${borderColor}`,
                  borderRadius: "14px",
                  color: "#ef4444",
                  fontWeight: "600",
                  fontSize: "17px",
                  cursor: "pointer",
                }}
              >
                Sign Out
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;