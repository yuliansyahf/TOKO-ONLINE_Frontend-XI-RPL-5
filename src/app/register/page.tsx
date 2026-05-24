"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";

// ─── Ikon SVG (sama seperti sebelumnya) ────────────────────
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

const UserIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const AlertIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const SuccessIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

// ─── Terjemahan ────────────────────────────────────────────
type Lang = "en" | "id";
const translations = {
  en: {
    brandTitle: "DompetTipis",
    brandDesc: "Register to start your smart financial journey. DompetTipis — where expenses align, savings shine.",
    registerTitle: "Create Account",
    registerSub: "Join now and start shopping smarter!",
    fullName: "Full Name",
    email: "Email",
    password: "Password",
    role: "Register as",
    roleUser: "Customer",
    roleAdmin: "Admin",
    registerBtn: "Create Account",
    registering: "Registering...",
    alreadyHave: "Already have an account?",
    loginLink: "Sign In",
    errorGeneric: "Registration failed. Try again.",
    successMsg: "Account created successfully! Redirecting to login...",
    langEn: "English (US)",
    langId: "Indonesia",
  },
  id: {
    brandTitle: "DompetTipis",
    brandDesc: "Daftar untuk memulai perjalanan keuangan cerdas. DompetTipis — tempat pengeluaran selaras, tabungan bersinar.",
    registerTitle: "Buat Akun",
    registerSub: "Bergabunglah dan mulai belanja lebih cerdas!",
    fullName: "Nama Lengkap",
    email: "Email",
    password: "Kata Sandi",
    role: "Daftar Sebagai",
    roleUser: "Pelanggan",
    roleAdmin: "Admin",
    registerBtn: "Buat Akun",
    registering: "Mendaftar...",
    alreadyHave: "Sudah punya akun?",
    loginLink: "Masuk",
    errorGeneric: "Gagal mendaftar. Coba lagi.",
    successMsg: "Akun berhasil dibuat! Mengalihkan ke halaman masuk...",
    langEn: "English (US)",
    langId: "Indonesia",
  },
};

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [lang, setLang] = useState<Lang>("en");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [focusName, setFocusName] = useState(false);
  const [focusEmail, setFocusEmail] = useState(false);
  const [focusPass, setFocusPass] = useState(false);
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

  // Tutup dropdown klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("password", form.password);
      formData.append("role", form.role);

      await api.post("/auth/register", formData);
      setSuccess(t.successMsg);
      setTimeout(() => router.push("/login"), 1500);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg || t.errorGeneric);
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
          --background: #f1f5f9;
          --white: #ffffff;
          --danger: #ef4444;
          --danger-bg: #fef2f2;
          --danger-border: #fecaca;
          --success: #10b981;
          --success-bg: #ecfdf5;
          --success-border: #a7f3d0;
          --shadow-card: 0 20px 35px -10px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.02);
          --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
          --radius-card: 32px;
          --radius-field: 14px;
        }

        body {
          background: var(--background);
          font-family: 'DM Sans', sans-serif;
        }

        .page-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .register-card {
          max-width: 1000px;
          width: 100%;
          background: var(--white);
          border-radius: var(--radius-card);
          box-shadow: var(--shadow-card);
          overflow: hidden;
        }

        .card-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }

        /* Kiri: Brand / Image */
        .left-brand {
          padding: 40px 36px;
          background: var(--elevated);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* Kanan: Form Register */
        .right-form {
          padding: 40px 36px;
          background: var(--white);
        }

        /* Language dropdown di kanan atas card */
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

        /* Typography */
        .register-title {
          font-family: 'Sora', sans-serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 8px;
          letter-spacing: -0.3px;
        }
        .register-sub {
          font-size: 15px;
          color: var(--text-muted);
          margin-bottom: 32px;
          line-height: 1.4;
        }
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

        /* Form fields */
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
        .field-input, .field-select {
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
        .field-select {
          padding: 0 16px 0 42px;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
        }
        .field-input:focus, .field-select:focus {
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
        .error-box, .success-box {
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: var(--radius-field);
          padding: 12px 16px;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 20px;
        }
        .error-box {
          background: var(--danger-bg);
          border: 1px solid var(--danger-border);
          color: var(--danger);
        }
        .success-box {
          background: var(--success-bg);
          border: 1px solid var(--success-border);
          color: var(--success);
        }
        .footer-link {
          text-align: center;
          margin-top: 24px;
          font-size: 14px;
          color: var(--text-muted);
        }
        .footer-link a {
          color: var(--primary);
          font-weight: 600;
          text-decoration: none;
        }
        .footer-link a:hover {
          text-decoration: underline;
        }

        @media (max-width: 800px) {
          .card-grid {
            grid-template-columns: 1fr;
          }
          .left-brand {
            border-right: none;
            border-bottom: 1px solid var(--border);
            text-align: center;
            padding: 32px 24px;
          }
          .right-form {
            padding: 32px 24px;
          }
          .register-title {
            font-size: 28px;
          }
          .brand-title {
            font-size: 28px;
          }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="page-container">
        <div className="register-card">
          <div className="lang-dropdown-container" ref={dropdownRef}>
            <div className="lang-selector" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <span className={`fi fi-${lang === "en" ? "us" : "id"}`}></span>
              <span>{lang === "en" ? t.langEn : t.langId}</span>
              <ChevronDownIcon />
            </div>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <div className={`dropdown-item ${lang === "en" ? "active" : ""}`} onClick={() => { setLang("en"); setDropdownOpen(false); }}>
                  <span className="fi fi-us"></span> {t.langEn}
                </div>
                <div className={`dropdown-item ${lang === "id" ? "active" : ""}`} onClick={() => { setLang("id"); setDropdownOpen(false); }}>
                  <span className="fi fi-id"></span> {t.langId}
                </div>
              </div>
            )}
          </div>

          <div className="card-grid">
            {/* KIRI: BRAND DompetTipis (Foto/Image bisa ditambahkan di sini jika diperlukan) */}
            <div className="left-brand">
              <div className="brand-title">DompetTipis</div>
              <div className="brand-description">{t.brandDesc}</div>
            </div>

            {/* KANAN: FORM REGISTER */}
            <div className="right-form">
              <h1 className="register-title">{t.registerTitle}</h1>
              <p className="register-sub">{t.registerSub}</p>

              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="error-box">
                    <AlertIcon />
                    {error}
                  </div>
                )}
                {success && (
                  <div className="success-box">
                    <SuccessIcon />
                    {success}
                  </div>
                )}

                <div className="field-group">
                  <label className="field-label">{t.fullName}</label>
                  <div className={`input-wrapper ${focusName ? "input-focused" : ""}`}>
                    <span className="input-icon"><UserIcon /></span>
                    <input
                      className="field-input"
                      name="name"
                      type="text"
                      placeholder={t.fullName}
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocusName(true)}
                      onBlur={() => setFocusName(false)}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">{t.email}</label>
                  <div className={`input-wrapper ${focusEmail ? "input-focused" : ""}`}>
                    <span className="input-icon"><MailIcon /></span>
                    <input
                      className="field-input"
                      name="email"
                      type="email"
                      placeholder={t.email}
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocusEmail(true)}
                      onBlur={() => setFocusEmail(false)}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">{t.password}</label>
                  <div className={`input-wrapper ${focusPass ? "input-focused" : ""}`}>
                    <span className="input-icon"><LockIcon /></span>
                    <input
                      className="field-input"
                      name="password"
                      type={showPass ? "text" : "password"}
                      placeholder={t.password}
                      value={form.password}
                      onChange={handleChange}
                      onFocus={() => setFocusPass(true)}
                      onBlur={() => setFocusPass(false)}
                      required
                      minLength={8}
                    />
                    <button type="button" className="input-right-btn" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">{t.role}</label>
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
                        <path d="M4 18v2c0 1.5 1.5 3 8 3s8-1.5 8-3v-2" />
                      </svg>
                    </span>
                    <select
                      name="role"
                      className="field-select"
                      value={form.role}
                      onChange={handleChange}
                    >
                      <option value="user">👤 {t.roleUser}</option>
                      <option value="admin">🛡️ {t.roleAdmin}</option>
                    </select>
                  </div>
                </div>

                <button className="btn-primary" type="submit" disabled={loading}>
                  {loading ? (
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      <span style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }}></span>
                      {t.registering}
                    </span>
                  ) : (
                    t.registerBtn
                  )}
                </button>
              </form>

              <div className="footer-link">
                {t.alreadyHave}{" "}
                <Link href="/login">{t.loginLink}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}