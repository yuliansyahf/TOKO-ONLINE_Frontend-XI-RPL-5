"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/admin/getuser");
        const data = res.data?.data || res.data || [];
        setUsers(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem", overflowY: "auto", height: "100vh" }}>
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontFamily: "var(--font-grotesk)", fontSize: "1.5rem", fontWeight: 700, color: "var(--text)" }}>Daftar Pengguna</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginTop: "0.2rem" }}>
          Semua pengguna yang terdaftar di sistem — Total: <strong style={{ color: "var(--primary-light)" }}>{users.length}</strong>
        </p>
      </div>

      {/* Search */}
      <div style={{ position: "relative", maxWidth: "380px", marginBottom: "1.5rem" }} className="animate-fade-in-up">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="input-field"
          placeholder="Cari nama atau email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ paddingLeft: "2.75rem" }}
        />
      </div>

      {/* Table */}
      <div className="card animate-fade-in-up" style={{ padding: 0, overflow: "hidden" }}>
        <div className="table-wrapper" style={{ border: "none", borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Avatar</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(6)].map((_, j) => (
                      <td key={j}><div className="skeleton" style={{ height: "14px", width: j === 1 ? "40px" : "75%" }} /></td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
                  {search ? "Tidak ada pengguna yang cocok" : "Belum ada pengguna"}
                </td></tr>
              ) : (
                filtered.map((u, i) => (
                  <tr key={u.id}>
                    <td style={{ color: "var(--text-muted)" }}>{i + 1}</td>
                    <td>
                      <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "linear-gradient(135deg, var(--primary), var(--accent))", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white", fontSize: "0.875rem" }}>
                        {u.name?.charAt(0).toUpperCase() || "?"}
                      </div>
                    </td>
                    <td style={{ fontWeight: 600, color: "var(--text)" }}>{u.name}</td>
                    <td style={{ color: "var(--text-muted)" }}>{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === "admin" ? "badge-primary" : "badge-success"}`}>
                        {u.role === "admin" ? "🛡️ Admin" : "👤 User"}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-success">Aktif</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
