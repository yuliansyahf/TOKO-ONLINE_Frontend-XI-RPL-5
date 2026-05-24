"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

interface HistoryItem {
  id: number;
  tanggal?: string;
  created_at?: string;
  total?: number;
  status?: string;
  detail?: {
    nama_barang?: string;
    qty?: number;
    harga?: number;
  }[];
  nama_barang?: string;
  qty?: number;
  harga?: number;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("/user/history_trans");
        const data = res.data?.data || res.data || [];
        setHistory(Array.isArray(data) ? data : []);
      } catch (err: unknown) {
        const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
        setError(msg || "Gagal mengambil riwayat transaksi.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("id-ID", {
      day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  };

  return (
    <div>
      <div className="animate-fade-in-up" style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontFamily: "var(--font-grotesk)", fontSize: "1.75rem", fontWeight: 800 }}>
          📋 Riwayat <span className="gradient-text">Transaksi</span>
        </h1>
        <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>Semua riwayat belanja Anda</p>
      </div>

      {error && (
        <div className="animate-fade-in" style={{ padding: "1rem 1.5rem", borderRadius: "12px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", marginBottom: "1.5rem" }}>
          ⚠️ {error}
        </div>
      )}

      <div className="card animate-fade-in-up" style={{ padding: 0, overflow: "hidden" }}>
        <div className="table-wrapper" style={{ border: "none", borderRadius: 0 }}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Produk</th>
                <th>Qty</th>
                <th>Harga Satuan</th>
                <th>Subtotal</th>
                <th>Tanggal</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(7)].map((_, j) => (
                      <td key={j}><div className="skeleton" style={{ height: "14px", width: "75%" }} /></td>
                    ))}
                  </tr>
                ))
              ) : history.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                        <polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                      </svg>
                      <p>Belum ada riwayat transaksi</p>
                      <a href="/user/katalog" style={{ color: "var(--primary-light)", textDecoration: "none", fontWeight: 600, fontSize: "0.875rem" }}>
                        Mulai belanja →
                      </a>
                    </div>
                  </td>
                </tr>
              ) : (
                history.map((h, i) => {
                  // Handle both flat structure and nested detail
                  const isFlat = !h.detail;
                  const namaBarang = isFlat ? (h.nama_barang || "-") : (h.detail?.[0]?.nama_barang || "-");
                  const qty = isFlat ? (h.qty || 1) : (h.detail?.[0]?.qty || 1);
                  const hargaSatuan = isFlat ? (h.harga || 0) : (h.detail?.[0]?.harga || 0);
                  const subtotal = Number(hargaSatuan) * Number(qty);
                  const tanggal = h.tanggal || h.created_at;
                  return (
                    <tr key={h.id || i}>
                      <td style={{ color: "var(--text-muted)" }}>{i + 1}</td>
                      <td style={{ fontWeight: 600 }}>{namaBarang}</td>
                      <td>
                        <span className="badge badge-primary">×{qty}</span>
                      </td>
                      <td style={{ color: "var(--text-muted)" }}>Rp {Number(hargaSatuan).toLocaleString("id-ID")}</td>
                      <td style={{ fontWeight: 700, color: "var(--primary-light)", fontFamily: "var(--font-grotesk)" }}>
                        Rp {subtotal.toLocaleString("id-ID")}
                      </td>
                      <td style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{formatDate(tanggal)}</td>
                      <td>
                        <span className={`badge ${h.status === "selesai" ? "badge-success" : "badge-warning"}`}>
                          {h.status || "Diproses"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
