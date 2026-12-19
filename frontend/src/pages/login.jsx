
import React, { useState } from "react";
import "./login.css";

// Agar logo public folder mein hai toh:
const logo = "/public/images/nexora-logo.png";

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/login/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        email: email,
                        password: password,
                        remember: remember,
                    }),
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Login Successful!");

                console.log(data);

                // Redirect after successful login
                window.location.href = "/dashboard/";
            } else {
                alert(data.message || "Invalid email or password");
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Unable to connect with server");
        }
    };

    return (

        <main className="login-page">

            {/* LEFT SECTION */}
            <section className="brand-panel">

                <div className="brand">

                    <div className="logo-mark">
                        <img
                            src={logo}
                            alt="NEXORA Logo"
                            className="nexora-logo"
                        />
                    </div>

                    <div className="brand-copy">
                        <h2>NEXORA</h2>
                        <p>Connect Beyond Limits.</p>
                    </div>

                </div>


                <div className="brand-visual">

                    <div className="visual-content">

                        <img
                            src={logo}
                            alt="NEXORA Logo"
                            className="nexora-logo"
                        />

                        <h2>NEXORA Edge Network</h2>

                    </div>

                </div>


                <div className="brand-description">

                    <h1>
                        Real-time communication, built for clarity.
                    </h1>

                    <p>
                        Instant messaging, group channels, and crystal-clear
                        voice in one bright, focused workspace.
                    </p>

                    <div className="status-line">

                        <span className="status-dot"></span>

                        All global edge relays operational • 99.99% uptime

                    </div>

                </div>

            </section>


            {/* RIGHT SECTION */}
            <section className="form-panel">

                <div className="login-card">

                    <div className="card-header">

                        <h1>Welcome back</h1>

                        <p>
                            Sign in to continue to your NEXORA workspace.
                        </p>

                    </div>


                    {/* LOGIN FORM */}
                    <form onSubmit={handleSubmit}>

                        {/* EMAIL */}
                        <div className="form-group">

                            <label htmlFor="email">
                                Email address
                            </label>

                            <div className="input-wrap">

                                <span className="field-icon">✉</span>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="alex@nexora.io"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}
                        <div className="form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="input-wrap">

                                <span className="field-icon">🔒</span>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    placeholder="••••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "🙈" : "👁"}
                                </button>

                            </div>

                        </div>


                        {/* OPTIONS */}
                        <div className="form-options">

                            <label className="remember-option">

                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={remember}
                                    onChange={(e) => setRemember(e.target.checked)}
                                />

                                Remember me

                            </label>

                            <a href="/forgot-password">
                                Forgot password?
                            </a>

                        </div>


                        {/* SIGN IN */}
                        <button
                            type="submit"
                            className="primary-button"
                        >
                            Sign in
                        </button>

                    </form>


                    {/* DIVIDER */}
                    <div className="separator">
                        <span>or continue with</span>
                    </div>


                    {/* GOOGLE */}
                    <a href="/auth/google" className="google-button">

                        <span className="google-g">G</span>

                        Sign in with Google

                    </a>


                    {/* SIGN UP */}
                    <p className="signup-text">

                        New to NEXORA?

                        <a href="/register">
                            Create account
                        </a>

                    </p>

                </div>

            </section>

        </main>

    );
}

export default Login;
