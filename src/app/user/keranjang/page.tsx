"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import api from "@/lib/axios";

const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_URL || "https://learn.smktelkom-mlg.sch.id/toko/images/";

export default function KeranjangPage() {
  const { items, removeFromCart, updateQty, clearCart, totalPrice, totalItems } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    setError("");
    try {
      const pesan = items.map((item) => ({
        barang_id: item.barang_id,
        qty: item.qty,
      }));
      await api.post("/user/transaksi", { pesan });
      setSuccess("Pesanan berhasil dibuat! Terima kasih telah berbelanja. 🎉");
      clearCart();
      setTimeout(() => router.push("/user/history"), 2000);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg || "Gagal memproses pesanan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !success) {
    return (
      <div style={{ textAlign: "center", padding: "5rem 1rem" }} className="animate-fade-in-up">
        <div style={{ width: "80px", height: "80px", borderRadius: "20px", background: "rgba(99,102,241,0.1)", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6" />
          </svg>
        </div>
        <h2 style={{ fontFamily: "var(--font-grotesk)", fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Keranjang kosong</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Anda belum menambahkan produk ke keranjang</p>
        <Link href="/user/katalog" className="btn-primary" style={{ display: "inline-flex" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Kembali Belanja
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="animate-fade-in-up" style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontFamily: "var(--font-grotesk)", fontSize: "1.75rem", fontWeight: 800 }}>
          🛒 Keranjang <span className="gradient-text">Belanja</span>
        </h1>
        <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>{totalItems} produk dipilih</p>
      </div>

      {success && (
        <div className="animate-fade-in" style={{ padding: "1rem 1.5rem", borderRadius: "12px", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981", marginBottom: "1.5rem", fontSize: "0.95rem", fontWeight: 500 }}>
          ✅ {success}
        </div>
      )}
      {error && (
        <div className="animate-fade-in" style={{ padding: "1rem 1.5rem", borderRadius: "12px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.5rem" }} className="lg:grid-cols-3">
        {/* Items list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", gridColumn: "span 2" }}>
          {items.map((item) => (
            <div
              key={item.barang_id}
              className="card animate-fade-in-up"
              style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}
            >
              <div style={{ width: "72px", height: "72px", borderRadius: "12px", overflow: "hidden", background: "var(--elevated)", flexShrink: 0 }}>
                <Image
                  src={IMAGE_BASE + item.image}
                  alt={item.nama_barang}
                  width={72}
                  height={72}
                  style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/72x72/1a1a35/6366f1?text=?"; }}
                />
              </div>

              <div style={{ flex: 1, minWidth: "140px" }}>
                <h3 style={{ fontFamily: "var(--font-grotesk)", fontWeight: 700, marginBottom: "0.25rem" }}>{item.nama_barang}</h3>
                <p style={{ color: "var(--primary-light)", fontWeight: 600 }}>Rp {Number(item.harga).toLocaleString("id-ID")}</p>
              </div>

              {/* Qty controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button
                  onClick={() => updateQty(item.barang_id, item.qty - 1)}
                  style={{ width: "30px", height: "30px", borderRadius: "8px", background: "var(--elevated)", border: "1px solid var(--border)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  −
                </button>
                <span style={{ fontWeight: 700, minWidth: "24px", textAlign: "center" }}>{item.qty}</span>
                <button
                  onClick={() => updateQty(item.barang_id, item.qty + 1)}
                  style={{ width: "30px", height: "30px", borderRadius: "8px", background: "var(--elevated)", border: "1px solid var(--border)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  +
                </button>
              </div>

              {/* Subtotal */}
              <div style={{ minWidth: "100px", textAlign: "right" }}>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Subtotal</p>
                <p style={{ fontFamily: "var(--font-grotesk)", fontWeight: 700, color: "var(--text)" }}>
                  Rp {(Number(item.harga) * item.qty).toLocaleString("id-ID")}
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.barang_id)}
                className="btn-danger"
                style={{ padding: "0.4rem 0.6rem" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="card animate-fade-in-up" style={{ alignSelf: "flex-start", position: "sticky", top: "80px" }}>
          <h2 style={{ fontFamily: "var(--font-grotesk)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "1.25rem" }}>Ringkasan Pesanan</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.25rem" }}>
            {items.map((item) => (
              <div key={item.barang_id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                <span style={{ color: "var(--text-muted)" }}>{item.nama_barang} × {item.qty}</span>
                <span>Rp {(Number(item.harga) * item.qty).toLocaleString("id-ID")}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginBottom: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 700 }}>Total</span>
              <span style={{ fontFamily: "var(--font-grotesk)", fontWeight: 800, fontSize: "1.25rem", color: "var(--primary-light)" }}>
                Rp {totalPrice.toLocaleString("id-ID")}
              </span>
            </div>
          </div>
          <button
            id="btn-checkout"
            className="btn-primary w-full animate-pulse-glow"
            onClick={handleCheckout}
            disabled={loading || items.length === 0}
            style={{ width: "100%", justifyContent: "center" }}
          >
            {loading ? (
              <>
                <div style={{ width: "16px", height: "16px", borderRadius: "50%", border: "2px solid white", borderTopColor: "transparent", animation: "spin 0.6s linear infinite" }} />
                Memproses...
              </>
            ) : "🛒 Buat Pesanan"}
          </button>
          <Link href="/user/katalog" style={{ display: "block", textAlign: "center", marginTop: "0.75rem", color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>
            ← Lanjut Belanja
          </Link>
        </div>
      </div>
    </div>
  );
}
