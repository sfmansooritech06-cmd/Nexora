import { useState } from "react";
import "./signup.css";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleAvatar = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image must be below 5MB");
        return;
      }

      setAvatar(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/signup/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: fullName,
          username: username,
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        window.location.href = "/login";
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("Unable to connect with server");
    }
  };

  return (
    <div className="signup-container">
      {/* LEFT SECTION */}
      <section className="signup-left">
        <div className="signup-brand">
          <div className="signup-logo">N</div>
          <div>
            <h2>NEXORA</h2>
            <p>Connect Beyond Limits.</p>
          </div>
        </div>

        <div className="signup-visual">
          <div className="visual-content">
            <div className="visual-logo">N</div>
            <h3>NEXORA Edge Network</h3>
          </div>
        </div>

        <div className="signup-description">
          <h1>Your people, channels, and media in sync.</h1>
          <p>
            Set up your profile in seconds and start collaborating
            across devices in real time.
          </p>
        </div>

        <div className="signup-features">
          <span>Instant group channels</span>
          <b>•</b>
          <span>HD voice & video</span>
          <b>•</b>
          <span>Cross-device sync</span>
        </div>
      </section>

      {/* RIGHT SECTION */}
      <section className="signup-right">
        <div className="signup-card">
          <div className="signup-heading">
            <h1>Create your account</h1>
            <p>Join NEXORA and start connecting beyond limits.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* AVATAR */}
            <div className="avatar-section">
              <label htmlFor="avatar" className="avatar-upload">
                {avatar ? <img src={avatar} alt="Profile" /> : <span>📷</span>}
              </label>
              <input
                type="file"
                id="avatar"
                accept="image/png,image/jpeg"
                hidden
                onChange={handleAvatar}
              />
              <div>
                <h4>Profile avatar</h4>
                <p>Upload PNG or JPG (max 5MB)</p>
              </div>
            </div>

            {/* NAME AND USERNAME */}
            <div className="signup-row">
              <div className="signup-field">
                <label>Full name</label>
                <input
                  type="text"
                  placeholder="Alex Rivera"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="signup-field">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="alex_rivera"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="signup-field">
              <label>Email address</label>
              <div className="signup-input-icon">
                <span>✉</span>
                <input
                  type="email"
                  placeholder="alex@nexora.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="signup-row">
              <div className="signup-field">
                <label>Password</label>
                <div className="signup-password">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 8 chars"
                    minLength="8"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              <div className="signup-field">
                <label>Confirm password</label>
                <div className="signup-password">
                  <input
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Repeat password"
                    minLength="8"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    {showConfirm ? "🙈" : "👁"}
                  </button>
                </div>
              </div>
            </div>

            {/* TERMS */}
            <div className="signup-terms">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to NEXORA's
                <a href="/terms"> Terms of Service </a>
                and
                <a href="/privacy"> Privacy Policy.</a>
              </label>
            </div>

            {/* BUTTON */}
            <button type="submit" className="signup-button">
              Create account
            </button>

            {/* LOGIN */}
            <div className="signup-login">
              Already have an account?
              <a href="/login"> Sign in</a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Signup;