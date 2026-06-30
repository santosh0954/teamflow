import { useState } from "react";
import { Icon } from "./UI";

// ── Shared field component ────────────────────────────────────────────────────
function Field({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  error,
}) {
  const [show, setShow] = useState(false);
  const inputType = type === "password" && show ? "text" : type;

  return (
    <div style={{ marginBottom: 18 }}>
      <label
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: "var(--md-on-surface-variant)",
          display: "block",
          marginBottom: 6,
          letterSpacing: "0.03em",
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        {icon && (
          <span
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <Icon
              name={icon}
              size={18}
              color={error ? "var(--md-red)" : "var(--md-on-surface-variant)"}
            />
          </span>
        )}
        <input
          className="md-input"
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            paddingLeft: icon ? 44 : 16,
            paddingRight: type === "password" ? 44 : 16,
            borderColor: error ? "var(--md-red)" : undefined,
          }}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
            }}
          >
            <Icon
              name={show ? "visibility_off" : "visibility"}
              size={18}
              color="var(--md-on-surface-variant)"
            />
          </button>
        )}
      </div>
      {error && (
        <p style={{ fontSize: 11, color: "var(--md-red)", marginTop: 4 }}>
          {error}
        </p>
      )}
    </div>
  );
}

// ── Login ─────────────────────────────────────────────────────────────────────
export function LoginPage({ onLogin, onGoSignup }) {
  const [email, setEmail] = useState("test@gmail.com");
  const [password, setPassword] = useState("123456");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setLoading(true);
    // Simulate async
    setTimeout(() => {
      setLoading(false);
      onLogin({ email, name: "Aisha Khan" });
    }, 900);
  };

  return (
    <AuthShell>
      <div style={{ marginBottom: 32 }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            fontFamily: "'Google Sans Display'",
            marginBottom: 6,
          }}
        >
          Welcome back
        </h1>
        <p style={{ fontSize: 14, color: "var(--md-on-surface-variant)" }}>
          Sign in to your TeamFlow workspace
        </p>
      </div>

      <Field
        label="Email address"
        type="email"
        value={email}
        onChange={(v) => {
          setEmail(v);
          setErrors((e) => ({ ...e, email: "" }));
        }}
        placeholder="you@company.com"
        icon="mail"
        error={errors.email}
      />
      <Field
        label="Password"
        type="password"
        value={password}
        onChange={(v) => {
          setPassword(v);
          setErrors((e) => ({ ...e, password: "" }));
        }}
        placeholder="Enter your password"
        icon="lock"
        error={errors.password}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 24,
          marginTop: -8,
        }}
      >
        <button
          className="btn btn-text"
          style={{ fontSize: 13, padding: "4px 0" }}
        >
          Forgot password?
        </button>
      </div>

      <button
        className="btn btn-filled"
        style={{
          width: "100%",
          justifyContent: "center",
          padding: "14px",
          fontSize: 15,
          borderRadius: 12,
          opacity: loading ? 0.7 : 1,
        }}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <>
            <Icon name="progress_activity" size={18} color="#fff" /> Signing in…
          </>
        ) : (
          "Sign In"
        )}
      </button>

      <div style={{ textAlign: "center", marginTop: 28 }}>
        <span style={{ fontSize: 14, color: "var(--md-on-surface-variant)" }}>
          Don't have an account?{" "}
        </span>
        <button
          className="btn btn-text"
          style={{ fontSize: 14, padding: "0 4px" }}
          onClick={onGoSignup}
        >
          Create account
        </button>
      </div>

      {/* Demo hint */}
      <div
        style={{
          marginTop: 24,
          background: "#f3edf7",
          borderRadius: 10,
          padding: "12px 16px",
          fontSize: 12,
          color: "var(--md-on-surface-variant)",
          lineHeight: 1.6,
        }}
      >
        <strong style={{ color: "var(--md-primary)" }}>Demo:</strong> Use any
        email & password to sign in.
      </div>
    </AuthShell>
  );
}

// ── Signup ────────────────────────────────────────────────────────────────────
export function SignupPage({ onSignup, onGoLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.role.trim()) e.role = "Job title is required";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Min 6 characters";
    if (form.confirm !== form.password) e.confirm = "Passwords do not match";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignup({ ...form });
    }, 900);
  };

  return (
    <AuthShell wide>
      <div style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            fontFamily: "'Google Sans Display'",
            marginBottom: 6,
          }}
        >
          Create your account
        </h1>
        <p style={{ fontSize: 14, color: "var(--md-on-surface-variant)" }}>
          Join your team on TeamFlow
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0 16px",
        }}
      >
        <Field
          label="Full name"
          value={form.name}
          onChange={(v) => set("name", v)}
          placeholder="Aisha Khan"
          icon="person"
          error={errors.name}
        />
        <Field
          label="Job title"
          value={form.role}
          onChange={(v) => set("role", v)}
          placeholder="Product Designer"
          icon="work"
          error={errors.role}
        />
      </div>
      <Field
        label="Work email"
        type="email"
        value={form.email}
        onChange={(v) => set("email", v)}
        placeholder="you@company.com"
        icon="mail"
        error={errors.email}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0 16px",
        }}
      >
        <Field
          label="Password"
          type="password"
          value={form.password}
          onChange={(v) => set("password", v)}
          placeholder="Min 6 characters"
          icon="lock"
          error={errors.password}
        />
        <Field
          label="Confirm password"
          type="password"
          value={form.confirm}
          onChange={(v) => set("confirm", v)}
          placeholder="Repeat password"
          icon="lock_reset"
          error={errors.confirm}
        />
      </div>

      {/* Terms */}
      <p
        style={{
          fontSize: 12,
          color: "var(--md-on-surface-variant)",
          marginBottom: 20,
          lineHeight: 1.6,
        }}
      >
        By creating an account you agree to our{" "}
        <span
          style={{
            color: "var(--md-primary)",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          Terms of Service
        </span>{" "}
        and{" "}
        <span
          style={{
            color: "var(--md-primary)",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          Privacy Policy
        </span>
        .
      </p>

      <button
        className="btn btn-filled"
        style={{
          width: "100%",
          justifyContent: "center",
          padding: "14px",
          fontSize: 15,
          borderRadius: 12,
          opacity: loading ? 0.7 : 1,
        }}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <>
            <Icon name="progress_activity" size={18} color="#fff" /> Creating
            account…
          </>
        ) : (
          "Create Account"
        )}
      </button>

      <div style={{ textAlign: "center", marginTop: 24 }}>
        <span style={{ fontSize: 14, color: "var(--md-on-surface-variant)" }}>
          Already have an account?{" "}
        </span>
        <button
          className="btn btn-text"
          style={{ fontSize: 14, padding: "0 4px" }}
          onClick={onGoLogin}
        >
          Sign in
        </button>
      </div>
    </AuthShell>
  );
}

// ── Auth Shell (shared layout) ────────────────────────────────────────────────
function AuthShell({ children, wide }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        fontFamily: "'Google Sans', sans-serif",
      }}
    >
      {/* Left panel — branding */}
      <div
        style={{
          background:
            "linear-gradient(145deg, #4a3880 0%, #6750a4 50%, #8b6fd4 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px",
          color: "white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -40,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "40%",
            right: -30,
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            position: "relative",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(4px)",
            }}
          >
            <Icon name="rocket_launch" size={24} color="white" fill />
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              fontFamily: "'Google Sans Display'",
            }}
          >
            TeamFlow
          </span>
        </div>

        {/* Tagline */}
        <div style={{ position: "relative" }}>
          <h2
            style={{
              fontSize: 36,
              fontWeight: 700,
              fontFamily: "'Google Sans Display'",
              lineHeight: 1.25,
              marginBottom: 16,
            }}
          >
            Ship faster,
            <br />
            together.
          </h2>
          <p
            style={{
              fontSize: 15,
              opacity: 0.8,
              lineHeight: 1.7,
              maxWidth: 340,
            }}
          >
            TeamFlow helps modern teams track projects, assign tasks, hit
            deadlines, and celebrate wins — all in one place.
          </p>

          {/* Feature pills */}
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 32 }}
          >
            {[
              "Kanban Boards",
              "Team Analytics",
              "Smart Notifications",
              "Deadline Tracking",
            ].map((f) => (
              <span
                key={f}
                style={{
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(4px)",
                  padding: "6px 14px",
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 500,
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            borderRadius: 16,
            padding: "20px",
            backdropFilter: "blur(4px)",
            border: "1px solid rgba(255,255,255,0.15)",
            position: "relative",
          }}
        >
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.7,
              opacity: 0.9,
              marginBottom: 12,
            }}
          >
            "TeamFlow transformed how our 40-person team collaborates. We cut
            missed deadlines by 60% in the first month."
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "#e8def8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                color: "#6750a4",
              }}
            >
              JL
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>Jamie Liu</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>
                VP Engineering, Acme Corp
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px",
          overflowY: "auto",
        }}
      >
        <div style={{ width: "100%", maxWidth: wide ? 480 : 400 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
