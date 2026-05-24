"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// ─── Ikon SVG (sama persis dengan kode Anda) ──────────
const EyeIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOffIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);
const MailIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const LockIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);
const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const HelpCircleIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <circle cx="12" cy="17" r=".5" fill="currentColor" />
  </svg>
);
const AlertIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

// ─── Terjemahan ────────────────────────────────────────────
type Lang = "en" | "id";
const translations = {
  en: {
    welcomeTitle: "Welcome Back!",
    welcomeSub: "Unlock the power of DompetTipis and continue your smart spending journey.",
    usernameLabel: "Username or Email",
    passwordLabel: "Password",
    forgotPassword: "Forgot Password?",
    login: "Login",
    signingIn: "Signing in...",
    orLoginWith: "Or login with",
    facebook: "Facebook",
    google: "Google",
    signUpText: "New to DompetTipis?",
    signUpLink: "Sign Up Here!",
    needHelp: "Need Help?",
    errorMessage: "Email or password is incorrect. Try again.",
    brandTitle: "DompetTipis",
    brandDesc: "Embark on a journey of smart financial management. DompetTipis — where expenses align, savings shine, and financial freedom soars.",
  },
  id: {
    welcomeTitle: "Selamat Datang Kembali!",
    welcomeSub: "Buka kekuatan DompetTipis dan lanjutkan perjalanan belanja cerdasmu.",
    usernameLabel: "Nama Pengguna atau Email",
    passwordLabel: "Kata Sandi",
    forgotPassword: "Lupa Kata Sandi?",
    login: "Masuk",
    signingIn: "Memasuki...",
    orLoginWith: "Atau masuk dengan",
    facebook: "Facebook",
    google: "Google",
    signUpText: "Baru di DompetTipis?",
    signUpLink: "Daftar di Sini!",
    needHelp: "Butuh Bantuan?",
    errorMessage: "Email atau kata sandi salah. Coba lagi.",
    brandTitle: "DompetTipis",
    brandDesc: "Mulailah perjalanan manajemen keuangan cerdas. DompetTipis — tempat pengeluaran selaras, tabungan bersinar, dan kebebasan finansial melambung.",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [focusEmail, setFocusEmail] = useState(false);
  const [focusPass, setFocusPass] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  // Load flag-icons CSS
  useEffect(() => {
    if (!document.getElementById("flag-icons-css")) {
      const link = document.createElement("link");
      link.id = "flag-icons-css";
      link.rel = "stylesheet";
      link.href = "https://cdn.jsdelivr.net/npm/flag-icons@6.6.6/css/flag-icons.min.css";
      document.head.appendChild(link);
    }
  }, []);

  // Tutup dropdown jika klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      // Ambil user dari localStorage setelah login sukses
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/user/katalog");
        }
      } else {
        router.push("/user/katalog");
      }
    } catch (err: any) {
      setError(err.message || t.errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #2563eb;
          --primary-dark: #1d4ed8;
          --primary-light: #3b82f6;
          --accent: #f97316;
          --accent-light: #fb923c;
          --text: #0f172a;
          --text-muted: #475569;
          --text-soft: #64748b;
          --border: #e2e8f0;
          --border-soft: #f1f5f9;
          --elevated: #f8fafc;
          --background: #f1f5f9; /* abu-abu sangat muda */
          --white: #ffffff;
          --danger: #ef4444;
          --danger-bg: #fef2f2;
          --danger-border: #fecaca;
          --shadow-card: 0 20px 35px -10px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.02);
          --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
          --radius-card: 32px;
          --radius-field: 14px;
        }

        body {
          background: var(--background);
          font-family: 'DM Sans', sans-serif;
        }

        /* Container centering */
        .page-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        /* Card utama */
        .login-card {
          max-width: 1000px;
          width: 100%;
          background: var(--white);
          border-radius: var(--radius-card);
          box-shadow: var(--shadow-card);
          overflow: hidden;
          transition: all 0.2s;
        }

        /* 2 kolom dengan grid 1:1 */
        .card-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }

        /* Kiri: form */
        .left-form {
          padding: 40px 36px;
          background: var(--white);
        }

        /* Kanan: branding */
        .right-brand {
          padding: 40px 36px;
          background: var(--elevated);
          border-left: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* Dropdown language di pojok kanan atas card */
        .lang-dropdown-container {
          display: flex;
          justify-content: flex-end;
          padding: 20px 24px 0 24px;
          position: relative;
        }

        .lang-selector {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--white);
          font-size: 13.5px;
          font-weight: 500;
          color: var(--text);
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
          z-index: 10;
        }
        .lang-selector:hover {
          border-color: var(--primary-light);
          background: var(--elevated);
        }
        .fi {
          font-size: 18px;
        }
        .dropdown-menu {
          position: absolute;
          top: 52px;
          right: 24px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 16px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          overflow: hidden;
          z-index: 20;
          min-width: 160px;
        }
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          cursor: pointer;
          font-size: 14px;
          transition: background 0.2s;
        }
        .dropdown-item:hover {
          background: var(--elevated);
        }
        .dropdown-item.active {
          background: var(--primary-light);
          color: white;
        }
        .dropdown-item.active .fi {
          filter: brightness(0) invert(1);
        }

        /* Welcome section */
        .welcome-title {
          font-family: 'Sora', sans-serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 8px;
          letter-spacing: -0.3px;
        }
        .welcome-sub {
          font-size: 15px;
          color: var(--text-muted);
          margin-bottom: 32px;
          line-height: 1.4;
        }

        /* Form fields - lebar tetap, tidak berubah saat ganti bahasa */
        .field-group {
          margin-bottom: 20px;
        }
        .field-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text);
          display: block;
          margin-bottom: 6px;
        }
        .input-wrapper {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-soft);
          pointer-events: none;
        }
        .field-input {
          width: 100%;
          height: 48px;
          padding: 0 40px 0 42px;
          border: 1.5px solid var(--border);
          border-radius: var(--radius-field);
          font-size: 15px;
          font-family: inherit;
          background: var(--white);
          transition: all 0.2s;
          outline: none;
        }
        .field-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
        }
        .input-right-btn {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-soft);
          display: flex;
        }
        .label-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }
        .forgot-link {
          font-size: 13px;
          color: var(--primary);
          font-weight: 500;
          text-decoration: none;
        }
        .forgot-link:hover {
          text-decoration: underline;
        }

        /* Buttons */
        .btn-primary {
          width: 100%;
          height: 48px;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: var(--radius-field);
          font-weight: 600;
          font-size: 15px;
          font-family: 'Sora', sans-serif;
          cursor: pointer;
          margin-top: 8px;
          transition: all 0.2s;
          box-shadow: var(--shadow-sm);
        }
        .btn-primary:hover:not(:disabled) {
          background: var(--primary-dark);
          transform: translateY(-1px);
        }
        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0 20px;
        }
        .divider-line {
          flex: 1;
          height: 1px;
          background: var(--border);
        }
        .divider-text {
          font-size: 12px;
          color: var(--text-soft);
          font-weight: 500;
        }

        .social-btn {
          width: 100%;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1.5px solid var(--border);
          border-radius: var(--radius-field);
          background: var(--white);
          font-weight: 500;
          font-size: 14px;
          color: var(--text);
          cursor: pointer;
          margin-bottom: 12px;
          transition: all 0.2s;
        }
        .social-btn:hover {
          background: var(--elevated);
          border-color: var(--primary-light);
        }

        /* Footer links */
        .left-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 32px;
          padding-top: 20px;
          border-top: 1px solid var(--border);
        }
        .signup-text {
          font-size: 14px;
          color: var(--text-muted);
        }
        .signup-link {
          color: var(--primary);
          font-weight: 600;
          text-decoration: none;
          margin-left: 4px;
        }
        .help-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          font-size: 14px;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 500;
        }
        .help-btn:hover {
          color: var(--primary);
        }

        /* Brand right side */
        .brand-title {
          font-family: 'Sora', sans-serif;
          font-size: 36px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          margin-bottom: 20px;
          letter-spacing: -0.5px;
        }
        .brand-description {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-muted);
        }

        .error-box {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--danger-bg);
          border: 1px solid var(--danger-border);
          border-radius: var(--radius-field);
          padding: 12px 16px;
          color: var(--danger);
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 20px;
        }

        /* Responsive */
        @media (max-width: 800px) {
          .card-grid {
            grid-template-columns: 1fr;
          }
          .right-brand {
            border-left: none;
            border-top: 1px solid var(--border);
            text-align: center;
            padding: 32px 24px;
          }
          .left-form {
            padding: 32px 24px;
          }
          .welcome-title {
            font-size: 28px;
          }
          .brand-title {
            font-size: 28px;
          }
          .lang-dropdown-container {
            padding: 16px 20px 0 20px;
          }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="page-container">
        <div className="login-card">
          {/* Language dropdown di dalam card */}
          <div className="lang-dropdown-container" ref={dropdownRef}>
            <div className="lang-selector" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <span className={`fi fi-${lang === "en" ? "us" : "id"}`}></span>
              <span>{lang === "en" ? "English (US)" : "Indonesia"}</span>
              <ChevronDownIcon />
            </div>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <div
                  className={`dropdown-item ${lang === "en" ? "active" : ""}`}
                  onClick={() => { setLang("en"); setDropdownOpen(false); }}
                >
                  <span className="fi fi-us"></span> English (US)
                </div>
                <div
                  className={`dropdown-item ${lang === "id" ? "active" : ""}`}
                  onClick={() => { setLang("id"); setDropdownOpen(false); }}
                >
                  <span className="fi fi-id"></span> Indonesia
                </div>
              </div>
            )}
          </div>

          <div className="card-grid">
            {/* KIRI: FORM LOGIN */}
            <div className="left-form">
              <h1 className="welcome-title">{t.welcomeTitle}</h1>
              <p className="welcome-sub">{t.welcomeSub}</p>

              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="error-box">
                    <AlertIcon />
                    {error}
                  </div>
                )}

                <div className="field-group">
                  <label className="field-label">{t.usernameLabel}</label>
                  <div className={`input-wrapper ${focusEmail ? "input-focused" : ""}`}>
                    <span className="input-icon"><MailIcon /></span>
                    <input
                      className="field-input"
                      type="email"
                      placeholder={t.usernameLabel}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusEmail(true)}
                      onBlur={() => setFocusEmail(false)}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <div className="label-row">
                    <label className="field-label">{t.passwordLabel}</label>
                    <a href="#" className="forgot-link">{t.forgotPassword}</a>
                  </div>
                  <div className={`input-wrapper ${focusPass ? "input-focused" : ""}`}>
                    <span className="input-icon"><LockIcon /></span>
                    <input
                      className="field-input"
                      type={showPass ? "text" : "password"}
                      placeholder={t.passwordLabel}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusPass(true)}
                      onBlur={() => setFocusPass(false)}
                      required
                    />
                    <button type="button" className="input-right-btn" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                </div>

                <button className="btn-primary" type="submit" disabled={loading}>
                  {loading ? (
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      <span style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }}></span>
                      {t.signingIn}
                    </span>
                  ) : (
                    t.login
                  )}
                </button>
              </form>

              <div className="divider">
                <div className="divider-line" />
                <span className="divider-text">{t.orLoginWith}</span>
                <div className="divider-line" />
              </div>

              <button className="social-btn"><FacebookIcon /> {t.facebook}</button>
              <button className="social-btn"><GoogleIcon /> {t.google}</button>

              <div className="left-footer">
                <span className="signup-text">
                  {t.signUpText}
                  <a href="/register" className="signup-link">{t.signUpLink}</a>
                </span>
                <button className="help-btn"><HelpCircleIcon /> {t.needHelp}</button>
              </div>
            </div>

            {/* KANAN: BRANDING DompetTipis */}
            <div className="right-brand">
              <div className="brand-title">DompetTipis</div>
              <div className="brand-description">{t.brandDesc}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}