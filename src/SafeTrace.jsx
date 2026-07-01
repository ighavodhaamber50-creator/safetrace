import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const T = {
  navy:      "#0B1526",
  navy2:     "#162035",
  navy3:     "#1E2D47",
  navy4:     "#243354",
  teal:      "#00C9A7",
  tealDim:   "#00987e",
  tealFaint: "rgba(0,201,167,0.12)",
  tealBorder:"rgba(0,201,167,0.28)",
  white:     "#F0F4FF",
  slate:     "#8B9DB5",
  slateLight:"#b0bfd4",
  amber:     "#FFB84D",
  amberFaint:"rgba(255,184,77,0.12)",
  danger:    "#FF6B6B",
  dangerFaint:"rgba(255,107,107,0.12)",
  purple:    "#7B8CDE",
  purpleFaint:"rgba(123,140,222,0.12)",
  card:      "rgba(255,255,255,0.055)",
  cardBorder:"rgba(255,255,255,0.10)",
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
    @import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.5.0/dist/tabler-icons.min.css');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: #060d18;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      font-family: 'Inter', sans-serif;
    }

    #root {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }

    ::-webkit-scrollbar { width: 0; }

    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes ping {
      0%   { transform: scale(1); opacity: 0.7; }
      100% { transform: scale(3); opacity: 0; }
    }
    @keyframes pulseRing {
      0%, 100% { opacity: 0.35; transform: scale(1); }
      50%       { opacity: 0.8;  transform: scale(1.07); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to   { transform: translateX(0);    opacity: 1; }
    }
    @keyframes slideInLeft {
      from { transform: translateX(-100%); opacity: 0; }
      to   { transform: translateX(0);     opacity: 1; }
    }
    @keyframes slideInUp {
      from { transform: translateY(100%); opacity: 0; }
      to   { transform: translateY(0);    opacity: 1; }
    }
    @keyframes bounceIn {
      0%   { transform: scale(0.7); opacity: 0; }
      60%  { transform: scale(1.08); opacity: 1; }
      100% { transform: scale(1); }
    }
    @keyframes shimmer {
      0%   { background-position: -400px 0; }
      100% { background-position: 400px 0; }
    }

    .anim-fade    { animation: fadeIn 0.35s ease both; }
    .anim-slideUp { animation: fadeSlideUp 0.4s ease both; }
    .anim-slideRight { animation: slideInRight 0.35s ease both; }
    .anim-slideLeft  { animation: slideInLeft  0.35s ease both; }
    .anim-bounceIn   { animation: bounceIn 0.5s cubic-bezier(.36,.07,.19,.97) both; }

    input, textarea, select {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.10);
      border-radius: 12px;
      padding: 14px 16px;
      font-size: 14px;
      color: #F0F4FF;
      font-family: 'Inter', sans-serif;
      outline: none;
      width: 100%;
      transition: border-color 0.2s;
    }
    input:focus, textarea:focus { border-color: #00C9A7; }
    input::placeholder { color: #8B9DB5; }

    .toggle {
      width: 44px; height: 24px;
      background: rgba(255,255,255,0.1);
      border-radius: 12px;
      position: relative;
      cursor: pointer;
      transition: background 0.25s;
      flex-shrink: 0;
    }
    .toggle.on { background: #00C9A7; }
    .toggle::after {
      content: '';
      position: absolute;
      width: 18px; height: 18px;
      background: white;
      border-radius: 50%;
      top: 3px; left: 3px;
      transition: transform 0.25s;
    }
    .toggle.on::after { transform: translateX(20px); }
  `}</style>
);

// ─── REUSABLE COMPONENTS ─────────────────────────────────────────────────────

const Phone = ({ children, style }) => (
  <div style={{
    width: 390,
    minHeight: 844,
    background: T.navy,
    borderRadius: 44,
    overflow: "hidden",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)",
    ...style,
  }}>
    {/* Status bar */}
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "14px 28px 0", flexShrink: 0,
    }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: T.white }}>9:41</span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <i className="ti ti-wifi" style={{ fontSize: 14, color: T.white }} />
        <i className="ti ti-signal-4g" style={{ fontSize: 14, color: T.white }} />
        <i className="ti ti-battery-3" style={{ fontSize: 14, color: T.white }} />
      </div>
    </div>
    {children}
  </div>
);

const Btn = ({ children, variant = "primary", onClick, style, disabled }) => {
  const base = {
    width: "100%", padding: "16px", borderRadius: 14,
    fontSize: 15, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif",
    cursor: disabled ? "not-allowed" : "pointer",
    border: "none", transition: "transform 0.12s, opacity 0.2s",
    opacity: disabled ? 0.5 : 1,
  };
  const variants = {
    primary:   { background: T.teal, color: T.navy },
    secondary: { background: "transparent", color: T.white, border: `1px solid ${T.cardBorder}` },
    danger:    { background: T.dangerFaint, color: T.danger, border: `1px solid rgba(255,107,107,0.3)` },
    ghost:     { background: "transparent", color: T.teal, border: `1px solid ${T.tealBorder}` },
  };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; }}
      onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      {children}
    </button>
  );
};

const Card = ({ children, style, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: T.card, border: `1px solid ${T.cardBorder}`,
      borderRadius: 16, padding: "14px 16px",
      cursor: onClick ? "pointer" : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);

const FieldLabel = ({ children }) => (
  <div style={{ fontSize: 11, fontWeight: 600, color: T.slate, marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.7px" }}>
    {children}
  </div>
);

const BottomNav = ({ active, navigate }) => {
  const items = [
    { id: "dashboard", icon: "ti-home",    label: "Home" },
    { id: "tracking",  icon: "ti-map",     label: "Tracking" },
    { id: "alerts",    icon: "ti-bell",    label: "Alerts" },
    { id: "zones",     icon: "ti-map-pin", label: "Zones" },
    { id: "profile",   icon: "ti-user",    label: "Profile" },
  ];
  return (
    <div style={{
      display: "flex", borderTop: `1px solid ${T.cardBorder}`,
      padding: "10px 0 20px", background: T.navy, flexShrink: 0,
    }}>
      {items.map(it => (
        <div
          key={it.id}
          onClick={() => navigate(it.id)}
          style={{
            flex: 1, display: "flex", flexDirection: "column",
            alignItems: "center", gap: 4, cursor: "pointer",
            opacity: active === it.id ? 1 : 0.45,
            transition: "opacity 0.2s",
          }}
        >
          <i className={`ti ${it.icon}`} style={{ fontSize: 22, color: active === it.id ? T.teal : T.slate }} />
          <span style={{ fontSize: 10, fontWeight: 500, color: active === it.id ? T.teal : T.slate }}>{it.label}</span>
        </div>
      ))}
    </div>
  );
};

const BackBtn = ({ onClick }) => (
  <div
    onClick={onClick}
    style={{
      width: 40, height: 40,
      background: T.card, border: `1px solid ${T.cardBorder}`,
      borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer", color: T.white, fontSize: 18, marginBottom: 24, flexShrink: 0,
    }}
  >
    ←
  </div>
);

const SectionHead = ({ title, action, onAction }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px 8px" }}>
    <span style={{ fontFamily: "'Space Grotesk'", fontSize: 15, fontWeight: 600, color: T.white }}>{title}</span>
    {action && <span onClick={onAction} style={{ fontSize: 12, color: T.teal, cursor: "pointer" }}>{action}</span>}
  </div>
);

const PingDot = ({ color = T.teal, size = 10 }) => (
  <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
    <div style={{ position: "absolute", inset: 0, background: color, borderRadius: "50%", animation: "ping 1.8s ease-out infinite" }} />
    <div style={{ position: "absolute", inset: 0, background: color, borderRadius: "50%" }} />
  </div>
);

const Toggle = ({ on, onToggle }) => (
  <div className={`toggle ${on ? "on" : ""}`} onClick={onToggle} />
);

// ─── MAP SVG COMPONENT ────────────────────────────────────────────────────────
const MapSVG = ({ showRoute = false, style }) => (
  <svg viewBox="0 0 350 220" style={{ width: "100%", height: "100%", ...style }}>
    {/* Roads */}
    <line x1="0" y1="90"  x2="350" y2="90"  stroke="rgba(255,255,255,0.07)" strokeWidth="14" />
    <line x1="0" y1="155" x2="350" y2="155" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
    <line x1="110" y1="0" x2="110" y2="220" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
    <line x1="240" y1="0" x2="240" y2="220" stroke="rgba(255,255,255,0.07)" strokeWidth="14" />
    {/* Road center lines */}
    <line x1="0" y1="90"  x2="350" y2="90"  stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="12,8" />
    <line x1="240" y1="0" x2="240" y2="220" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="12,8" />
    {/* Blocks */}
    <rect x="120" y="20"  width="60" height="55" rx="4" fill="rgba(255,255,255,0.04)" />
    <rect x="10"  y="20"  width="85" height="55" rx="4" fill="rgba(255,255,255,0.04)" />
    <rect x="10"  y="105" width="85" height="38" rx="4" fill="rgba(255,255,255,0.04)" />
    <rect x="120" y="105" width="100" height="38" rx="4" fill="rgba(255,255,255,0.04)" />
    <rect x="255" y="20"  width="80" height="55" rx="4" fill="rgba(255,255,255,0.04)" />
    <rect x="255" y="105" width="80" height="38" rx="4" fill="rgba(255,255,255,0.04)" />
    <rect x="10"  y="170" width="215" height="38" rx="4" fill="rgba(255,255,255,0.04)" />
    <rect x="255" y="170" width="80" height="38" rx="4" fill="rgba(255,255,255,0.04)" />

    {/* School safe zone */}
    <circle cx="50" cy="47" r="38" fill="rgba(255,184,77,0.06)" stroke="rgba(255,184,77,0.35)" strokeWidth="1.5" strokeDasharray="5,3" />
    {/* Home safe zone */}
    <circle cx="280" cy="135" r="36" fill="rgba(0,201,167,0.06)" stroke="rgba(0,201,167,0.35)" strokeWidth="1.5" strokeDasharray="5,3" />

    {/* Route (dashed) */}
    {showRoute && (
      <path d="M 50 47 Q 110 47 140 90 Q 170 120 220 135 Q 255 135 280 135"
        fill="none" stroke={T.teal} strokeWidth="2" strokeDasharray="6,4" opacity="0.6" />
    )}

    {/* School marker */}
    <rect x="38" y="38" width="24" height="18" rx="3" fill={T.amber} opacity="0.9" />
    <text x="50" y="50" textAnchor="middle" fontSize="8" fill={T.navy} fontWeight="700">SCH</text>

    {/* Home marker */}
    <polygon points="280,122 290,132 290,148 270,148 270,132" fill={T.purple} opacity="0.9" />
    <text x="280" y="143" textAnchor="middle" fontSize="7" fill={T.white}>H</text>

    {/* Child position */}
    <circle cx="175" cy="100" r="14" fill="rgba(0,201,167,0.15)" stroke="rgba(0,201,167,0.3)" strokeWidth="1" />
    <circle cx="175" cy="100" r="7" fill={T.teal} />
    <circle cx="175" cy="100" r="7" fill={T.teal} style={{ animation: "ping 1.8s ease-out infinite", opacity: 0.6 }} />
    <text x="175" y="88" textAnchor="middle" fontSize="9" fill={T.teal} fontWeight="600">Olivia</text>
  </svg>
);

// ─── SPLASH SCREEN ────────────────────────────────────────────────────────────
const SplashScreen = ({ onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 2200); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, position: "relative" }} className="anim-fade">
      {[240, 180, 120].map((s, i) => (
        <div key={s} style={{
          position: "absolute", width: s, height: s,
          border: "1px solid rgba(0,201,167,0.2)", borderRadius: "50%",
          animation: `pulseRing ${1.8 + i * 0.3}s ease-in-out ${i * 0.4}s infinite`,
        }} />
      ))}
      <div style={{
        width: 80, height: 80, background: T.tealFaint,
        border: `1.5px solid ${T.teal}`, borderRadius: 24,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 36, animation: "bounceIn 0.6s 0.3s ease both",
        zIndex: 1,
      }}>🛡</div>
      <div style={{ fontFamily: "'Space Grotesk'", fontSize: 34, fontWeight: 700, color: T.white, letterSpacing: -0.5, zIndex: 1 }}>SafeTrace</div>
      <div style={{ fontSize: 13, color: T.teal, fontWeight: 500, letterSpacing: 1, zIndex: 1 }}>PROTECT EVERY JOURNEY</div>
    </div>
  );
};

// ─── WELCOME SCREEN ───────────────────────────────────────────────────────────
const WelcomeScreen = ({ navigate }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column" }} className="anim-slideUp">
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 32px 24px", gap: 16 }}>
      {/* Circular map preview */}
      <div style={{
        width: 240, height: 240, borderRadius: "50%",
        background: T.navy3, border: `2px solid ${T.tealFaint}`,
        overflow: "hidden", position: "relative", marginBottom: 8,
      }}>
        <MapSVG showRoute style={{ position: "absolute", inset: 0 }} />
      </div>
      <div style={{ fontFamily: "'Space Grotesk'", fontSize: 28, fontWeight: 700, textAlign: "center", lineHeight: 1.2, color: T.white }}>
        Know where your<br />child is, always.
      </div>
      <div style={{ fontSize: 14, color: T.slate, textAlign: "center", lineHeight: 1.7, maxWidth: 280 }}>
        Real-time GPS tracking, geofence alerts, and instant SOS — all in one app.
      </div>

      {/* Feature pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 4 }}>
        {["📍 Live tracking", "🔔 Instant alerts", "🛡 Safe zones", "🆘 SOS button"].map(f => (
          <div key={f} style={{
            background: T.card, border: `1px solid ${T.cardBorder}`,
            borderRadius: 20, padding: "6px 12px", fontSize: 12, color: T.slateLight,
          }}>{f}</div>
        ))}
      </div>
    </div>
    <div style={{ padding: "0 24px 40px", display: "flex", flexDirection: "column", gap: 12 }}>
      <Btn onClick={() => navigate("login")}>Sign in</Btn>
      <Btn variant="secondary" onClick={() => navigate("register")}>Create account</Btn>
    </div>
  </div>
);

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
const LoginScreen = ({ navigate }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate("dashboard"); }, 1200);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px 32px", overflowY: "auto" }} className="anim-slideRight">
      <BackBtn onClick={() => navigate("welcome")} />
      <div style={{ fontFamily: "'Space Grotesk'", fontSize: 28, fontWeight: 700, color: T.white, marginBottom: 6 }}>Welcome back</div>
      <div style={{ fontSize: 13, color: T.slate, marginBottom: 28 }}>Sign in to your SafeTrace account</div>

      <div style={{ marginBottom: 16 }}>
        <FieldLabel>Email</FieldLabel>
        <input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <div style={{ marginBottom: 8, position: "relative" }}>
        <FieldLabel>Password</FieldLabel>
        <input type={showPw ? "text" : "password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
        <div onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 14, top: 38, color: T.slate, cursor: "pointer", fontSize: 16 }}>
          <i className={`ti ${showPw ? "ti-eye-off" : "ti-eye"}`} />
        </div>
      </div>
      <div style={{ textAlign: "right", marginBottom: 28, fontSize: 13, color: T.teal, cursor: "pointer" }}
        onClick={() => navigate("forgot")}>
        Forgot password?
      </div>

      <Btn onClick={handleLogin} disabled={loading}>
        {loading ? <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <div style={{ width: 16, height: 16, border: "2px solid rgba(0,0,0,0.3)", borderTopColor: T.navy, borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
          Signing in…
        </span> : "Sign in"}
      </Btn>

      <div style={{ textAlign: "center", fontSize: 13, color: T.slate, marginTop: 20 }}>
        No account? <span onClick={() => navigate("register")} style={{ color: T.teal, cursor: "pointer", fontWeight: 500 }}>Create one</span>
      </div>
    </div>
  );
};

// ─── REGISTER SCREEN ──────────────────────────────────────────────────────────
const RegisterScreen = ({ navigate }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", child: "", childAge: "" });
  const [loading, setLoading] = useState(false);
  const upd = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate("dashboard"); }, 1400);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px 32px", overflowY: "auto" }} className="anim-slideRight">
      <BackBtn onClick={() => step === 1 ? navigate("welcome") : setStep(1)} />

      {/* Progress */}
      <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
        {[1, 2].map(s => (
          <div key={s} style={{ flex: 1, height: 3, borderRadius: 2, background: s <= step ? T.teal : T.cardBorder, transition: "background 0.3s" }} />
        ))}
      </div>

      {step === 1 && <>
        <div style={{ fontFamily: "'Space Grotesk'", fontSize: 28, fontWeight: 700, color: T.white, marginBottom: 6 }}>Create account</div>
        <div style={{ fontSize: 13, color: T.slate, marginBottom: 24 }}>Step 1 of 2 — Your details</div>

        <div style={{ marginBottom: 14 }}><FieldLabel>Full name</FieldLabel><input placeholder="Ada Johnson" value={form.name} onChange={upd("name")} /></div>
        <div style={{ marginBottom: 14 }}><FieldLabel>Email</FieldLabel><input type="email" placeholder="your@email.com" value={form.email} onChange={upd("email")} /></div>
        <div style={{ marginBottom: 14 }}><FieldLabel>Phone number</FieldLabel><input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={upd("phone")} /></div>
        <div style={{ marginBottom: 24 }}><FieldLabel>Password</FieldLabel><input type="password" placeholder="Min. 8 characters" value={form.password} onChange={upd("password")} /></div>

        <Btn onClick={() => setStep(2)}>Continue →</Btn>
        <div style={{ textAlign: "center", fontSize: 13, color: T.slate, marginTop: 16 }}>
          Already have an account? <span onClick={() => navigate("login")} style={{ color: T.teal, cursor: "pointer", fontWeight: 500 }}>Sign in</span>
        </div>
      </>}

      {step === 2 && <>
        <div style={{ fontFamily: "'Space Grotesk'", fontSize: 28, fontWeight: 700, color: T.white, marginBottom: 6 }}>Add your child</div>
        <div style={{ fontSize: 13, color: T.slate, marginBottom: 24 }}>Step 2 of 2 — Child profile</div>

        <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
          {["👧", "👦", "🧒"].map(e => (
            <div key={e} onClick={() => setForm(f => ({ ...f, emoji: e }))} style={{
              flex: 1, height: 60, background: form.emoji === e ? T.tealFaint : T.card,
              border: `1px solid ${form.emoji === e ? T.teal : T.cardBorder}`,
              borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28, cursor: "pointer", transition: "border-color 0.2s",
            }}>{e}</div>
          ))}
        </div>
        <div style={{ marginBottom: 14 }}><FieldLabel>Child's name</FieldLabel><input placeholder="Olivia" value={form.child} onChange={upd("child")} /></div>
        <div style={{ marginBottom: 14 }}><FieldLabel>Age</FieldLabel><input type="number" placeholder="8" value={form.childAge} onChange={upd("childAge")} /></div>
        <div style={{ marginBottom: 24 }}>
          <FieldLabel>Device ID</FieldLabel>
          <input placeholder="ST-XXXX-XXXX (from device)" />
          <div style={{ fontSize: 11, color: T.slate, marginTop: 6 }}>Found on the back of the SafeTrace tracker</div>
        </div>

        <Btn onClick={handleSubmit} disabled={loading}>
          {loading ? <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <div style={{ width: 16, height: 16, border: "2px solid rgba(0,0,0,0.3)", borderTopColor: T.navy, borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
            Setting up…
          </span> : "Finish setup"}
        </Btn>
      </>}
    </div>
  );
};

// ─── FORGOT PASSWORD SCREEN ───────────────────────────────────────────────────
const ForgotScreen = ({ navigate }) => {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px 32px" }} className="anim-slideRight">
      <BackBtn onClick={() => navigate("login")} />
      {!sent ? <>
        <div style={{ fontFamily: "'Space Grotesk'", fontSize: 28, fontWeight: 700, color: T.white, marginBottom: 6 }}>Reset password</div>
        <div style={{ fontSize: 13, color: T.slate, marginBottom: 28 }}>We'll send a reset link to your email</div>
        <div style={{ marginBottom: 24 }}><FieldLabel>Email</FieldLabel><input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <Btn onClick={() => setSent(true)}>Send reset link</Btn>
      </> : (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
          <div style={{ fontSize: 56 }} className="anim-bounceIn">📧</div>
          <div style={{ fontFamily: "'Space Grotesk'", fontSize: 22, fontWeight: 700, color: T.white }}>Check your email</div>
          <div style={{ fontSize: 14, color: T.slate, maxWidth: 260, lineHeight: 1.6 }}>We sent a reset link to <span style={{ color: T.white }}>{email || "your email"}</span>. It expires in 15 minutes.</div>
          <Btn onClick={() => navigate("login")} style={{ marginTop: 16 }}>Back to sign in</Btn>
        </div>
      )}
    </div>
  );
};

// ─── DASHBOARD SCREEN ─────────────────────────────────────────────────────────
const DashboardScreen = ({ navigate }) => {
  const [refreshing, setRefreshing] = useState(false);

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const recentAlerts = [
    { icon: "🏫", color: T.tealFaint, title: "Left school safe zone", time: "3:18 PM · Heading home", border: T.tealBorder },
    { icon: "🔋", color: T.amberFaint, title: "Battery at 80%", time: "1:45 PM · Device status", border: "rgba(255,184,77,0.28)" },
    { icon: "🏠", color: T.tealFaint, title: "Arrived at home", time: "3:52 PM · Entered safe zone", border: T.tealBorder },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto" }} className="anim-fade">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px 10px", flexShrink: 0 }}>
        <div>
          <div style={{ fontSize: 12, color: T.slate }}>Good afternoon,</div>
          <div style={{ fontFamily: "'Space Grotesk'", fontSize: 20, fontWeight: 700, color: T.white }}>Ada Johnson</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div onClick={refresh} style={{ width: 38, height: 38, background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <i className="ti ti-refresh" style={{ fontSize: 16, color: T.slate, animation: refreshing ? "spin 0.7s linear infinite" : "none" }} />
          </div>
          <div onClick={() => navigate("profile")} style={{ width: 38, height: 38, background: T.tealFaint, border: `1.5px solid ${T.teal}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: T.teal, cursor: "pointer" }}>
            AJ
          </div>
        </div>
      </div>

      {/* Map */}
      <div style={{ margin: "0 20px", borderRadius: 18, overflow: "hidden", height: 195, background: T.navy3, position: "relative", border: `1px solid ${T.cardBorder}`, flexShrink: 0 }}>
        <MapSVG showRoute />
        <div style={{ position: "absolute", top: 10, left: 10, background: "rgba(0,201,167,0.16)", border: `1px solid ${T.tealBorder}`, borderRadius: 20, padding: "4px 10px", fontSize: 11, fontWeight: 600, color: T.teal, display: "flex", alignItems: "center", gap: 6 }}>
          <PingDot size={7} /> Live
        </div>
        <div onClick={() => navigate("tracking")} style={{ position: "absolute", bottom: 10, right: 10, background: T.navy2, border: `1px solid ${T.cardBorder}`, borderRadius: 8, padding: "6px 12px", fontSize: 11, color: T.teal, cursor: "pointer", fontWeight: 500 }}>
          Full map →
        </div>
      </div>

      {/* Child card */}
      <div style={{ margin: "12px 20px 0" }}>
        <Card>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#5B6DB5,#7B8CDE)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>👧</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Space Grotesk'", fontSize: 15, fontWeight: 600, color: T.white }}>Olivia Johnson, 8</div>
              <div style={{ fontSize: 12, color: T.teal, marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                <PingDot size={6} /> Near Oak Street · Moving
              </div>
            </div>
            <div style={{ background: T.tealFaint, border: `1px solid ${T.tealBorder}`, borderRadius: 10, padding: "8px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: T.teal }}>✓</div>
              <div style={{ fontSize: 10, color: T.teal, fontWeight: 500 }}>Safe</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${T.cardBorder}` }}>
            {[["78%", "Battery", T.teal], ["Strong", "Signal", T.white], ["2m ago", "Updated", T.white]].map(([v, l, c]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Space Grotesk'", fontSize: 16, fontWeight: 600, color: c }}>{v}</div>
                <div style={{ fontSize: 10, color: T.slate, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent alerts */}
      <SectionHead title="Recent alerts" action="See all" onAction={() => navigate("alerts")} />
      {recentAlerts.map((a, i) => (
        <div key={i} style={{ margin: "0 20px 8px" }}>
          <Card style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px" }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: a.color, border: `1px solid ${a.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>{a.icon}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: T.white }}>{a.title}</div>
              <div style={{ fontSize: 11, color: T.slate, marginTop: 2 }}>{a.time}</div>
            </div>
          </Card>
        </div>
      ))}

      {/* Guardian quick access */}
      <SectionHead title="Guardians" action="Manage" onAction={() => navigate("guardians")} />
      <div style={{ margin: "0 20px 16px", display: "flex", gap: 10 }}>
        {[["AJ", "Ada (You)", T.teal], ["MJ", "Marcus", T.purple]].map(([init, name, c]) => (
          <Card key={name} style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${c}22`, border: `1.5px solid ${c}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: c, flexShrink: 0 }}>{init}</div>
            <div style={{ fontSize: 12, color: T.slateLight }}>{name}</div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── LIVE TRACKING SCREEN ─────────────────────────────────────────────────────
const TrackingScreen = ({ navigate }) => {
  const [following, setFollowing] = useState(true);
  const [showHistory, setShowHistory] = useState(false);

  const history = [
    { time: "3:52 PM", loc: "12 Oak Street (Home)", icon: "🏠" },
    { time: "3:18 PM", loc: "Leaving Oak Ave", icon: "🚶" },
    { time: "3:10 PM", loc: "Near Maple Ave", icon: "📍" },
    { time: "3:05 PM", loc: "Corner of Elm St", icon: "📍" },
    { time: "8:12 AM", loc: "45 Maple Ave (School)", icon: "🏫" },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }} className="anim-fade">
      {/* Full map */}
      <div style={{ flex: 1, background: T.navy3, position: "relative", minHeight: 400 }}>
        <MapSVG showRoute style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }} />

        {/* Top bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
          <div onClick={() => navigate("dashboard")} style={{ width: 38, height: 38, background: "rgba(11,21,38,0.85)", border: `1px solid ${T.cardBorder}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: T.white, fontSize: 18, backdropFilter: "blur(8px)", flexShrink: 0 }}>←</div>
          <div style={{ flex: 1, background: "rgba(11,21,38,0.85)", border: `1px solid ${T.cardBorder}`, borderRadius: 10, padding: "8px 14px", backdropFilter: "blur(8px)" }}>
            <div style={{ fontSize: 11, color: T.slate }}>Tracking</div>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 14, fontWeight: 600, color: T.white }}>Olivia Johnson</div>
          </div>
          <div style={{ background: "rgba(0,201,167,0.16)", border: `1px solid ${T.tealBorder}`, borderRadius: 10, padding: "8px 12px", fontSize: 11, fontWeight: 600, color: T.teal, display: "flex", alignItems: "center", gap: 5, backdropFilter: "blur(8px)" }}>
            <PingDot size={6} /> Live
          </div>
        </div>

        {/* Controls */}
        <div style={{ position: "absolute", right: 14, top: 80, display: "flex", flexDirection: "column", gap: 8 }}>
          {[["ti-plus", () => {}], ["ti-minus", () => {}], ["ti-current-location", () => setFollowing(true)]].map(([icon, fn], i) => (
            <div key={i} onClick={fn} style={{ width: 38, height: 38, background: "rgba(11,21,38,0.85)", border: `1px solid ${T.cardBorder}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(8px)" }}>
              <i className={`ti ${icon}`} style={{ fontSize: 16, color: T.white }} />
            </div>
          ))}
        </div>
      </div>

      {/* Info panel */}
      <div style={{ background: T.navy, padding: "14px 20px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 14, fontWeight: 600, color: T.white }}>Near Oak Street</div>
            <div style={{ fontSize: 11, color: T.teal }}>Moving ↗</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div onClick={() => setFollowing(!following)} style={{ padding: "5px 12px", borderRadius: 8, background: following ? T.tealFaint : T.card, border: `1px solid ${following ? T.tealBorder : T.cardBorder}`, fontSize: 11, color: following ? T.teal : T.slate, cursor: "pointer", fontWeight: 500 }}>
              {following ? "Following" : "Follow"}
            </div>
            <div onClick={() => setShowHistory(!showHistory)} style={{ padding: "5px 12px", borderRadius: 8, background: showHistory ? T.tealFaint : T.card, border: `1px solid ${showHistory ? T.tealBorder : T.cardBorder}`, fontSize: 11, color: showHistory ? T.teal : T.slate, cursor: "pointer", fontWeight: 500 }}>
              History
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: showHistory ? 12 : 0 }}>
          {[["🔋", "78%", "Battery"], ["📡", "Strong", "Signal"], ["⚡", "Online", "Status"], ["🕒", "2m", "Last ping"]].map(([ic, v, l]) => (
            <div key={l} style={{ background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 10, padding: "8px", textAlign: "center" }}>
              <div style={{ fontSize: 14 }}>{ic}</div>
              <div style={{ fontFamily: "'Space Grotesk'", fontSize: 13, fontWeight: 600, color: T.white }}>{v}</div>
              <div style={{ fontSize: 9, color: T.slate, marginTop: 1 }}>{l}</div>
            </div>
          ))}
        </div>

        {showHistory && (
          <div style={{ borderTop: `1px solid ${T.cardBorder}`, paddingTop: 12 }}>
            <div style={{ fontSize: 12, color: T.slate, marginBottom: 8, fontWeight: 500 }}>Route history — today</div>
            {history.map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ fontSize: 14, flexShrink: 0 }}>{h.icon}</div>
                <div style={{ flex: 1, fontSize: 12, color: T.slateLight }}>{h.loc}</div>
                <div style={{ fontSize: 11, color: T.slate }}>{h.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── ALERTS SCREEN ────────────────────────────────────────────────────────────
const AlertsScreen = ({ navigate }) => {
  const [filter, setFilter] = useState("all");

  const alerts = [
    { type: "sos",      icon: "🆘", color: T.dangerFaint, border: "rgba(255,107,107,0.3)", title: "SOS button pressed", desc: "Olivia pressed the emergency button. Location: 12 Oak Street.", time: "Yesterday · 4:02 PM" },
    { type: "zone",     icon: "🏫", color: T.tealFaint,   border: T.tealBorder,             title: "Arrived at school",       desc: "Olivia entered the school safe zone on time.",          time: "Today · 8:12 AM" },
    { type: "zone",     icon: "🏠", color: T.tealFaint,   border: T.tealBorder,             title: "Left school safe zone",   desc: "Olivia is heading home after school.",                 time: "Today · 3:18 PM" },
    { type: "device",   icon: "🔋", color: T.amberFaint,  border: "rgba(255,184,77,0.28)",  title: "Low battery warning",     desc: "Device battery dropped below 20%. Charge soon.",       time: "Yesterday · 6:30 PM" },
    { type: "device",   icon: "📡", color: T.card,        border: T.cardBorder,             title: "GPS signal lost",         desc: "Signal interrupted briefly near the tunnel on Elm St.", time: "Yesterday · 8:45 AM" },
    { type: "zone",     icon: "👵", color: T.tealFaint,   border: T.tealBorder,             title: "Arrived at Grandma's",    desc: "Olivia entered the Grandma's house safe zone.",        time: "Mon · 4:15 PM" },
    { type: "device",   icon: "⚡", color: T.tealFaint,   border: T.tealBorder,             title: "Device back online",      desc: "SafeTrace tracker reconnected after brief outage.",    time: "Mon · 9:02 AM" },
  ];

  const filters = [
    { id: "all", label: "All" },
    { id: "sos", label: "SOS" },
    { id: "zone", label: "Zones" },
    { id: "device", label: "Device" },
  ];

  const visible = filter === "all" ? alerts : alerts.filter(a => a.type === filter);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }} className="anim-fade">
      <div style={{ padding: "16px 20px 0", flexShrink: 0 }}>
        <div style={{ fontFamily: "'Space Grotesk'", fontSize: 24, fontWeight: 700, color: T.white, marginBottom: 14 }}>Alerts</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {filters.map(f => (
            <div key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: "7px 14px", borderRadius: 20,
              background: filter === f.id ? T.teal : T.card,
              border: `1px solid ${filter === f.id ? T.teal : T.cardBorder}`,
              color: filter === f.id ? T.navy : T.slateLight,
              fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
            }}>{f.label}</div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 8 }}>
        {visible.map((a, i) => (
          <div key={i} style={{ margin: "0 20px 10px" }}>
            <Card style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px" }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: a.color, border: `1px solid ${a.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, flexShrink: 0 }}>{a.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: T.white }}>{a.title}</div>
                <div style={{ fontSize: 12, color: T.slate, marginTop: 3, lineHeight: 1.5 }}>{a.desc}</div>
                <div style={{ fontSize: 11, color: T.slate, marginTop: 6 }}>{a.time}</div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── SAFE ZONES SCREEN ────────────────────────────────────────────────────────
const ZonesScreen = ({ navigate }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newZone, setNewZone] = useState({ name: "", address: "", radius: "100" });

  const zones = [
    { icon: "🏫", color: T.amberFaint, border: "rgba(255,184,77,0.28)", name: "School",          address: "45 Maple Avenue",  radius: "150m", status: "outside" },
    { icon: "🏠", color: T.purpleFaint, border: "rgba(123,140,222,0.3)", name: "Home",            address: "12 Oak Street",    radius: "100m", status: "outside" },
    { icon: "👵", color: T.tealFaint,  border: T.tealBorder,             name: "Grandma's house", address: "8 Birch Lane",     radius: "80m",  status: "outside" },
    { icon: "🏊", color: T.tealFaint,  border: T.tealBorder,             name: "Swimming club",   address: "99 River Road",    radius: "120m", status: "outside" },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }} className="anim-fade">
      <div style={{ padding: "16px 20px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <div style={{ fontFamily: "'Space Grotesk'", fontSize: 24, fontWeight: 700, color: T.white }}>Safe zones</div>
        <div onClick={() => setShowAdd(!showAdd)} style={{ background: T.tealFaint, border: `1px solid ${T.tealBorder}`, borderRadius: 10, padding: "8px 14px", fontSize: 13, fontWeight: 600, color: T.teal, cursor: "pointer" }}>
          {showAdd ? "✕ Cancel" : "+ Add zone"}
        </div>
      </div>

      {showAdd && (
        <div style={{ margin: "0 20px 14px" }} className="anim-slideUp">
          <Card style={{ border: `1px solid ${T.tealBorder}` }}>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 14, fontWeight: 600, color: T.teal, marginBottom: 12 }}>New safe zone</div>
            <div style={{ marginBottom: 10 }}><FieldLabel>Zone name</FieldLabel><input placeholder="e.g. Park" value={newZone.name} onChange={e => setNewZone(z => ({ ...z, name: e.target.value }))} /></div>
            <div style={{ marginBottom: 10 }}><FieldLabel>Address</FieldLabel><input placeholder="Enter address" value={newZone.address} onChange={e => setNewZone(z => ({ ...z, address: e.target.value }))} /></div>
            <div style={{ marginBottom: 12 }}>
              <FieldLabel>Radius: {newZone.radius}m</FieldLabel>
              <input type="range" min="50" max="500" value={newZone.radius} onChange={e => setNewZone(z => ({ ...z, radius: e.target.value }))} style={{ background: "transparent", border: "none", padding: "8px 0" }} />
            </div>
            <Btn onClick={() => setShowAdd(false)}>Save zone</Btn>
          </Card>
        </div>
      )}

      <div style={{ margin: "0 20px 10px", padding: "10px 14px", background: T.tealFaint, border: `1px solid ${T.tealBorder}`, borderRadius: 12 }}>
        <div style={{ fontSize: 12, color: T.teal, lineHeight: 1.5 }}>
          📍 Olivia is currently between zones — moving from school toward home.
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 8 }}>
        {zones.map((z, i) => (
          <div key={i} style={{ margin: "0 20px 10px" }}>
            <Card style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: 13, background: z.color, border: `1px solid ${z.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{z.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: T.white }}>{z.name}</div>
                <div style={{ fontSize: 12, color: T.slate, marginTop: 2 }}>{z.address} · {z.radius} radius</div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 20, background: T.card, border: `1px solid ${T.cardBorder}`, color: T.slate }}>Outside</div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── GUARDIANS SCREEN ─────────────────────────────────────────────────────────
const GuardiansScreen = ({ navigate }) => {
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [invited, setInvited] = useState(false);

  const guardians = [
    { init: "AJ", name: "Ada Johnson", role: "Primary guardian", color: T.teal, you: true },
    { init: "MJ", name: "Marcus Johnson", role: "Guardian · Can view location", color: T.purple, you: false },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 20px 24px", overflowY: "auto" }} className="anim-slideRight">
      <BackBtn onClick={() => navigate("dashboard")} />
      <div style={{ fontFamily: "'Space Grotesk'", fontSize: 24, fontWeight: 700, color: T.white, marginBottom: 6 }}>Guardians</div>
      <div style={{ fontSize: 13, color: T.slate, marginBottom: 20 }}>People who can track Olivia's location</div>

      {guardians.map((g, i) => (
        <Card key={i} style={{ marginBottom: 10, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${g.color}22`, border: `1.5px solid ${g.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: g.color, flexShrink: 0 }}>{g.init}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.white }}>{g.name} {g.you && <span style={{ fontSize: 10, background: T.tealFaint, color: T.teal, padding: "2px 6px", borderRadius: 6, marginLeft: 6 }}>You</span>}</div>
            <div style={{ fontSize: 12, color: T.slate, marginTop: 2 }}>{g.role}</div>
          </div>
          {!g.you && (
            <div style={{ fontSize: 18, color: T.danger, cursor: "pointer", padding: "4px 8px" }}>✕</div>
          )}
        </Card>
      ))}

      <div style={{ marginTop: 16 }}>
        {!showInvite ? (
          <Btn variant="ghost" onClick={() => setShowInvite(true)}>+ Invite a guardian</Btn>
        ) : !invited ? (
          <Card style={{ border: `1px solid ${T.tealBorder}` }} className="anim-slideUp">
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 14, fontWeight: 600, color: T.teal, marginBottom: 12 }}>Invite by email</div>
            <div style={{ marginBottom: 12 }}><input type="email" placeholder="guardian@email.com" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} /></div>
            <div style={{ marginBottom: 12 }}>
              <FieldLabel>Permissions</FieldLabel>
              {["View live location", "Receive alerts", "Manage safe zones"].map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 2 ? `1px solid ${T.cardBorder}` : "none" }}>
                  <span style={{ fontSize: 13, color: T.slateLight }}>{p}</span>
                  <Toggle on={i < 2} onToggle={() => {}} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="secondary" onClick={() => setShowInvite(false)} style={{ flex: 1 }}>Cancel</Btn>
              <Btn onClick={() => setInvited(true)} style={{ flex: 1 }}>Send invite</Btn>
            </div>
          </Card>
        ) : (
          <div style={{ textAlign: "center", padding: "20px 0" }} className="anim-bounceIn">
            <div style={{ fontSize: 40, marginBottom: 10 }}>✉️</div>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 16, fontWeight: 600, color: T.white, marginBottom: 6 }}>Invite sent!</div>
            <div style={{ fontSize: 13, color: T.slate }}>They'll receive an email to join SafeTrace.</div>
            <Btn variant="ghost" onClick={() => { setShowInvite(false); setInvited(false); setInviteEmail(""); }} style={{ marginTop: 16 }}>Done</Btn>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── DEVICE MONITOR SCREEN ────────────────────────────────────────────────────
const DeviceScreen = ({ navigate }) => {
  const metrics = [
    { label: "Battery", value: "78%", icon: "🔋", color: T.teal, sub: "~6 hrs remaining" },
    { label: "GPS signal", value: "Strong", icon: "📡", color: T.teal, sub: "6 satellites locked" },
    { label: "Network", value: "4G LTE", icon: "📶", color: T.teal, sub: "Connected via T-Mobile" },
    { label: "Last sync", value: "2m ago", icon: "🔄", color: T.white, sub: "3:58 PM today" },
    { label: "Device temp", value: "Normal", icon: "🌡", color: T.teal, sub: "28°C · Operating range" },
    { label: "Firmware", value: "v2.4.1", icon: "⚙️", color: T.white, sub: "Up to date" },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 20px 24px", overflowY: "auto" }} className="anim-slideRight">
      <BackBtn onClick={() => navigate("profile")} />
      <div style={{ fontFamily: "'Space Grotesk'", fontSize: 24, fontWeight: 700, color: T.white, marginBottom: 4 }}>Device monitor</div>
      <div style={{ fontSize: 13, color: T.slate, marginBottom: 20 }}>Olivia's SafeTrace tracker · ST-4829-KLM7</div>

      <Card style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, padding: "16px" }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: T.tealFaint, border: `1.5px solid ${T.teal}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>🛡</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Space Grotesk'", fontSize: 15, fontWeight: 600, color: T.white }}>Tracker online</div>
          <div style={{ fontSize: 12, color: T.teal, marginTop: 3, display: "flex", alignItems: "center", gap: 6 }}><PingDot size={6} /> Connected · All systems normal</div>
        </div>
        <div style={{ fontSize: 24 }}>✅</div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {metrics.map((m, i) => (
          <Card key={i} style={{ padding: "12px 14px" }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>{m.icon}</div>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 18, fontWeight: 700, color: m.color }}>{m.value}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: T.white, marginTop: 2 }}>{m.label}</div>
            <div style={{ fontSize: 10, color: T.slate, marginTop: 2 }}>{m.sub}</div>
          </Card>
        ))}
      </div>

      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        <Btn variant="ghost">Request location update</Btn>
        <Btn variant="secondary">Restart device</Btn>
      </div>
    </div>
  );
};

// ─── PROFILE SCREEN ───────────────────────────────────────────────────────────
const ProfileScreen = ({ navigate }) => {
  const sections = [
    {
      title: "Account",
      items: [
        { icon: "ti-user",   label: "Edit profile",        action: () => navigate("edit-profile") },
        { icon: "ti-lock",   label: "Change password",     action: () => {} },
        { icon: "ti-users",  label: "Guardian sharing",    action: () => navigate("guardians") },
        { icon: "ti-device-mobile", label: "Device monitor", action: () => navigate("device") },
      ],
    },
    {
      title: "Preferences",
      items: [
        { icon: "ti-bell",     label: "Notifications",  action: () => navigate("notifications") },
        { icon: "ti-moon",     label: "Dark mode",      action: () => {} },
        { icon: "ti-language", label: "Language",       action: () => {} },
        { icon: "ti-shield",   label: "Privacy",        action: () => {} },
      ],
    },
    {
      title: "Support",
      items: [
        { icon: "ti-help",        label: "Help & FAQ",     action: () => {} },
        { icon: "ti-info-circle", label: "About SafeTrace", action: () => {} },
      ],
    },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto" }} className="anim-fade">
      <div style={{ padding: "24px 20px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <div style={{ width: 80, height: 80, borderRadius: 24, background: T.tealFaint, border: `2px solid ${T.teal}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>👩</div>
        <div style={{ fontFamily: "'Space Grotesk'", fontSize: 20, fontWeight: 700, color: T.white }}>Ada Johnson</div>
        <div style={{ fontSize: 13, color: T.slate }}>ada.johnson@email.com</div>
        <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
          <div style={{ background: T.tealFaint, border: `1px solid ${T.tealBorder}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, color: T.teal }}>1 child</div>
          <div style={{ background: T.tealFaint, border: `1px solid ${T.tealBorder}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, color: T.teal }}>2 guardians</div>
          <div style={{ background: T.tealFaint, border: `1px solid ${T.tealBorder}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, color: T.teal }}>4 zones</div>
        </div>
      </div>

      {sections.map(sec => (
        <div key={sec.title}>
          <div style={{ fontSize: 11, color: T.slate, padding: "10px 20px 4px", textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 500 }}>{sec.title}</div>
          {sec.items.map((item, i) => (
            <div key={i} onClick={item.action} style={{ margin: "0 20px 6px", background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 12, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
              <i className={`ti ${item.icon}`} style={{ fontSize: 18, color: T.slate, flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 14, color: T.white }}>{item.label}</span>
              <i className="ti ti-chevron-right" style={{ fontSize: 14, color: T.slate }} />
            </div>
          ))}
        </div>
      ))}

      <div style={{ margin: "10px 20px 20px" }}>
        <div onClick={() => navigate("welcome")} style={{ background: T.dangerFaint, border: "1px solid rgba(255,107,107,0.2)", borderRadius: 12, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <i className="ti ti-logout" style={{ fontSize: 18, color: T.danger }} />
          <span style={{ fontSize: 14, color: T.danger, fontWeight: 500 }}>Sign out</span>
        </div>
      </div>
    </div>
  );
};

// ─── EDIT PROFILE SCREEN ──────────────────────────────────────────────────────
const EditProfileScreen = ({ navigate }) => {
  const [form, setForm] = useState({ name: "Ada Johnson", email: "ada.johnson@email.com", phone: "+1 (555) 012-3456" });
  const [saved, setSaved] = useState(false);
  const upd = k => e => { setForm(f => ({ ...f, [k]: e.target.value })); setSaved(false); };
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px 32px", overflowY: "auto" }} className="anim-slideRight">
      <BackBtn onClick={() => navigate("profile")} />
      <div style={{ fontFamily: "'Space Grotesk'", fontSize: 24, fontWeight: 700, color: T.white, marginBottom: 20 }}>Edit profile</div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
        <div style={{ width: 80, height: 80, borderRadius: 24, background: T.tealFaint, border: `2px solid ${T.teal}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, position: "relative" }}>
          👩
          <div style={{ position: "absolute", bottom: -4, right: -4, width: 24, height: 24, background: T.teal, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>✏️</div>
        </div>
        <div style={{ fontSize: 12, color: T.teal, marginTop: 10, cursor: "pointer" }}>Change photo</div>
      </div>

      {[["name", "Full name", "text", "Ada Johnson"], ["email", "Email", "email", "your@email.com"], ["phone", "Phone", "tel", "+1 (555) 000-0000"]].map(([k, label, type, ph]) => (
        <div key={k} style={{ marginBottom: 14 }}>
          <FieldLabel>{label}</FieldLabel>
          <input type={type} placeholder={ph} value={form[k]} onChange={upd(k)} />
        </div>
      ))}

      <div style={{ marginTop: 8 }}>
        <Btn onClick={() => setSaved(true)}>{saved ? "✓ Saved!" : "Save changes"}</Btn>
      </div>
    </div>
  );
};

// ─── NOTIFICATIONS SCREEN ─────────────────────────────────────────────────────
const NotificationsScreen = ({ navigate }) => {
  const [prefs, setPrefs] = useState({
    sos: true, zone_enter: true, zone_exit: true,
    battery: true, offline: true, signal: false,
  });
  const toggle = k => setPrefs(p => ({ ...p, [k]: !p[k] }));

  const groups = [
    { title: "Safety", items: [
      { key: "sos",        label: "SOS button pressed",      desc: "Immediate alert when Olivia presses SOS" },
      { key: "zone_exit",  label: "Leaves a safe zone",      desc: "Alert when Olivia exits any safe zone" },
      { key: "zone_enter", label: "Enters a safe zone",      desc: "Alert when Olivia arrives at a safe zone" },
    ]},
    { title: "Device", items: [
      { key: "battery",    label: "Low battery",             desc: "Alert when battery drops below 20%" },
      { key: "offline",    label: "Device goes offline",     desc: "Alert when tracker loses connection" },
      { key: "signal",     label: "GPS signal lost",         desc: "Alert when GPS lock is interrupted" },
    ]},
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px 32px", overflowY: "auto" }} className="anim-slideRight">
      <BackBtn onClick={() => navigate("profile")} />
      <div style={{ fontFamily: "'Space Grotesk'", fontSize: 24, fontWeight: 700, color: T.white, marginBottom: 20 }}>Notifications</div>

      {groups.map(group => (
        <div key={group.title} style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: T.slate, textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 500, marginBottom: 10 }}>{group.title}</div>
          {group.items.map((item, i) => (
            <Card key={item.key} style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: T.white }}>{item.label}</div>
                <div style={{ fontSize: 11, color: T.slate, marginTop: 2 }}>{item.desc}</div>
              </div>
              <Toggle on={prefs[item.key]} onToggle={() => toggle(item.key)} />
            </Card>
          ))}
        </div>
      ))}
    </div>
  );
};

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
const TABBED = ["dashboard", "tracking", "alerts", "zones", "profile"];

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [prevScreen, setPrevScreen] = useState(null);

  const navigate = (s) => {
    setPrevScreen(screen);
    setScreen(s);
  };

  const renderScreen = () => {
    switch (screen) {
      case "splash":         return <SplashScreen onDone={() => navigate("welcome")} />;
      case "welcome":        return <WelcomeScreen navigate={navigate} />;
      case "login":          return <LoginScreen navigate={navigate} />;
      case "register":       return <RegisterScreen navigate={navigate} />;
      case "forgot":         return <ForgotScreen navigate={navigate} />;
      case "dashboard":      return <DashboardScreen navigate={navigate} />;
      case "tracking":       return <TrackingScreen navigate={navigate} />;
      case "alerts":         return <AlertsScreen navigate={navigate} />;
      case "zones":          return <ZonesScreen navigate={navigate} />;
      case "profile":        return <ProfileScreen navigate={navigate} />;
      case "guardians":      return <GuardiansScreen navigate={navigate} />;
      case "device":         return <DeviceScreen navigate={navigate} />;
      case "edit-profile":   return <EditProfileScreen navigate={navigate} />;
      case "notifications":  return <NotificationsScreen navigate={navigate} />;
      default:               return <DashboardScreen navigate={navigate} />;
    }
  };

  const showNav = TABBED.includes(screen);

  return (
    <>
      <GlobalStyle />
      <Phone>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {renderScreen()}
        </div>
        {showNav && <BottomNav active={screen} navigate={navigate} />}
      </Phone>
    </>
  );
}
