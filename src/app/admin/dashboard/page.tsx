"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/axios";

interface StatsData {
  totalBarang: number;
  totalUsers: number;
}

function StatCard({ label, value, icon, color, loading }: { label: string; value: number | string; icon: React.ReactNode; color: string; loading: boolean }) {
  return (
    <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", position: "relative", overflow: "hidden" }}>
      <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</p>
        {loading ? (
          <div className="skeleton" style={{ width: "60px", height: "28px", marginTop: "4px" }} />
        ) : (
          <p style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-grotesk)" }}>{value}</p>
        )}
      </div>
      {/* Decorative */}
      <div style={{ position: "absolute", right: "-20px", top: "-20px", width: "80px", height: "80px", borderRadius: "50%", background: color, opacity: 0.1 }} />
    </div>
  );
}

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<StatsData>({ totalBarang: 0, totalUsers: 0 });
  const [loading, setLoading] = useState(true);
  const [recentBarang, setRecentBarang] = useState<{ id: number; nama_barang: string; harga: number; stok: number }[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [barangRes, userRes] = await Promise.all([
          api.get("/admin/getbarang"),
          api.get("/admin/getuser"),
        ]);
        const barangData = barangRes.data?.data || barangRes.data || [];
        const userData = userRes.data?.data || userRes.data || [];
        setStats({
          totalBarang: Array.isArray(barangData) ? barangData.length : 0,
          totalUsers: Array.isArray(userData) ? userData.length : 0,
        });
        setRecentBarang((Array.isArray(barangData) ? barangData : []).slice(0, 5));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Selamat pagi" : hour < 17 ? "Selamat siang" : "Selamat malam";

  return (
    <div style={{ padding: "2rem", overflowY: "auto", height: "100vh" }}>
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "var(--font-grotesk)", fontSize: "1.75rem", fontWeight: 700, color: "var(--text)" }}>
          {greeting}, <span className="gradient-text">{user?.name?.split(" ")[0] || "Admin"}</span> 👋
        </h1>
        <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>
          {new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Stats Cards */}
      <div
        className="animate-fade-in-up"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", marginBottom: "2rem" }}
      >
        <StatCard
          label="Total Produk"
          value={stats.totalBarang}
          color="rgba(99,102,241,0.2)"
          loading={loading}
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            </svg>
          }
        />
        <StatCard
          label="Total Pengguna"
          value={stats.totalUsers}
          color="rgba(139,92,246,0.2)"
          loading={loading}
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
          }
        />
        <StatCard
          label="Kategori"
          value="Umum"
          color="rgba(16,185,129,0.2)"
          loading={false}
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
            </svg>
          }
        />
        <StatCard
          label="Status API"
          value="Online ✓"
          color="rgba(245,158,11,0.2)"
          loading={false}
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          }
        />
      </div>

      {/* Recent Products Table */}
      <div className="card animate-fade-in-up" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontFamily: "var(--font-grotesk)", fontWeight: 700, fontSize: "1.05rem" }}>Produk Terbaru</h2>
          <a href="/admin/barang" style={{ color: "var(--primary-light)", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none" }}>
            Lihat semua →
          </a>
        </div>
        <div className="table-wrapper" style={{ border: "none", borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Nama Barang</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(4)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(5)].map((_, j) => (
                      <td key={j}><div className="skeleton" style={{ height: "16px", width: "80%" }} /></td>
                    ))}
                  </tr>
                ))
              ) : recentBarang.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>Belum ada data produk</td></tr>
              ) : (
                recentBarang.map((b, i) => (
                  <tr key={b.id}>
                    <td style={{ color: "var(--text-muted)" }}>{i + 1}</td>
                    <td style={{ fontWeight: 500 }}>{b.nama_barang}</td>
                    <td style={{ color: "var(--primary-light)", fontWeight: 600 }}>Rp {Number(b.harga).toLocaleString("id-ID")}</td>
                    <td>{b.stok}</td>
                    <td>
                      <span className={`badge ${b.stok > 0 ? "badge-success" : "badge-danger"}`}>
                        {b.stok > 0 ? "Tersedia" : "Habis"}
                      </span>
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
