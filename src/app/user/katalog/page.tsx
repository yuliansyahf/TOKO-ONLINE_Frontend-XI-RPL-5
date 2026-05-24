"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { useCart } from "@/context/CartContext";

interface Barang {
  id: number;
  nama_barang: string;
  deskripsi: string;
  harga: number;
  stok: number;
  image: string;
}

const IMAGE_BASE =
  process.env.NEXT_PUBLIC_IMAGE_URL ||
  "https://learn.smktelkom-mlg.sch.id/toko/images/";

// Fungsi untuk membersihkan path gambar dari awalan "images/"
const cleanImagePath = (imagePath: string) => {
  if (imagePath.startsWith("images/")) {
    return imagePath.substring(7);
  }
  return imagePath;
};

function ProductCard({
  barang,
  onAdd,
  added,
}: {
  barang: Barang;
  onAdd: () => void;
  added: boolean;
}) {
  const imageUrl = IMAGE_BASE + cleanImagePath(barang.image);
  // State untuk fallback jika gambar gagal
  const [imgSrc, setImgSrc] = useState(imageUrl);
  const [errorCount, setErrorCount] = useState(0);

  const handleError = () => {
    if (errorCount === 0) {
      // Coba gunakan placeholder dengan huruf pertama
      setImgSrc(
        `https://placehold.co/400x200/f8fafc/2563eb?text=${encodeURIComponent(
          barang.nama_barang.charAt(0)
        )}`
      );
      setErrorCount(1);
    } else if (errorCount === 1) {
      // Jika placeholder juga gagal, gunakan placeholder default
      setImgSrc("/placeholder.png"); // Pastikan ada file ini di public, atau ganti dengan URL lain
      setErrorCount(2);
    }
  };

  return (
    <div
      className="card"
      style={{
        padding: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(-4px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 12px 40px rgba(0,0,0,0.08)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Image - menggunakan tag img biasa */}
      <div
        style={{
          position: "relative",
          height: "200px",
          background: "var(--elevated)",
          overflow: "hidden",
        }}
      >
        <img
          src={imgSrc}
          alt={barang.nama_barang}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          onError={handleError}
        />
        {barang.stok === 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="badge badge-danger" style={{ fontSize: "0.875rem" }}>
              Stok Habis
            </span>
          </div>
        )}
        {barang.stok > 0 && barang.stok <= 5 && (
          <div style={{ position: "absolute", top: "8px", right: "8px" }}>
            <span className="badge badge-warning">Sisa {barang.stok}</span>
          </div>
        )}
      </div>

      {/* Content (sama seperti sebelumnya) */}
      <div
        style={{
          padding: "1.25rem",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-grotesk)",
            fontWeight: 700,
            fontSize: "1rem",
            color: "var(--text)",
            marginBottom: "0.375rem",
          }}
        >
          {barang.nama_barang}
        </h3>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.8rem",
            marginBottom: "auto",
            lineHeight: 1.6,
          }}
        >
          {barang.deskripsi}
        </p>
        <div
          style={{
            marginTop: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-grotesk)",
              fontWeight: 700,
              fontSize: "1.1rem",
              color: "var(--primary-light)",
            }}
          >
            Rp {Number(barang.harga).toLocaleString("id-ID")}
          </p>
          <button
            id={`btn-add-${barang.id}`}
            className={added ? "btn-success" : "btn-primary"}
            onClick={onAdd}
            disabled={barang.stok === 0}
            style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}
          >
            {added ? (
              <>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Ditambah
              </>
            ) : (
              <>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Keranjang
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function KatalogPage() {
  const [barangList, setBarangList] = useState<Barang[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const { addToCart, items } = useCart();

  useEffect(() => {
    const fetchBarang = async () => {
      try {
        const res = await api.get("/user/getbarang");
        const data = res.data?.data || res.data || [];
        setBarangList(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchBarang();
  }, []);

  const handleAdd = (barang: Barang) => {
    addToCart({
      barang_id: barang.id,
      nama_barang: barang.nama_barang,
      harga: Number(barang.harga),
      image: barang.image,
    });
    setAddedIds((prev) => new Set([...prev, barang.id]));
    setTimeout(() => {
      setAddedIds((prev) => {
        const s = new Set(prev);
        s.delete(barang.id);
        return s;
      });
    }, 1500);
  };

  const filtered = barangList.filter((b) =>
    b.nama_barang.toLowerCase().includes(search.toLowerCase())
  );

  const cartIds = new Set(items.map((i) => i.barang_id));

  return (
    <div>
      {/* HERO SECTION (sama seperti sebelumnya, tidak diubah) */}
      <section
        className="animate-fade-in-up"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "3rem 1rem 2rem",
          marginBottom: "2rem",
          borderRadius: "20px",
          background:
            "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(249,115,22,0.06) 100%)",
          border: "1px solid var(--border)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-60px",
            top: "-60px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            background: "var(--primary)",
            opacity: 0.08,
            filter: "blur(50px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "-40px",
            bottom: "-40px",
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            background: "var(--accent)",
            opacity: 0.07,
            filter: "blur(45px)",
          }}
        />
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
            fontWeight: 800,
            lineHeight: 1.2,
            maxWidth: "700px",
            marginBottom: "1rem",
          }}
        >
          Jelajahi Katalog <span className="gradient-text">Produk Terbaik</span>
        </h1>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1.05rem",
            maxWidth: "520px",
            marginBottom: "2rem",
          }}
        >
          Temukan berbagai produk favorit Anda dari koleksi kami. Mulai dari
          kebutuhan harian hingga barang eksklusif.
        </p>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "2.5rem",
          }}
        >
          <a href="#katalog-grid" className="btn-primary">
            Mulai Belanja
          </a>
          <a
            href="#katalog-grid"
            className="btn-ghost"
            style={{ padding: "0.75rem 1.5rem" }}
          >
            Lihat Koleksi
          </a>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.25rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: "var(--text-muted)",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.03em",
            }}
          >
            Trusted by
          </span>
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              alignItems: "center",
              color: "var(--text-muted)",
              fontSize: "0.9rem",
              fontWeight: 500,
              filter: "grayscale(0.5)",
              opacity: 0.8,
            }}
          >
            <span>@zootv</span>
            <span>@amara</span>
            <span>@kanba</span>
          </div>
        </div>
      </section>

      {/* Pencarian */}
      <div
        className="animate-fade-in"
        style={{
          position: "relative",
          maxWidth: "420px",
          marginBottom: "1.5rem",
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            position: "absolute",
            left: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text-muted)",
          }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="input-field"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ paddingLeft: "2.75rem" }}
        />
      </div>

      {/* Results count */}
      {!loading && (
        <p
          className="animate-fade-in"
          style={{
            color: "var(--text-muted)",
            fontSize: "0.875rem",
            marginBottom: "1.25rem",
          }}
        >
          Menampilkan{" "}
          <strong style={{ color: "var(--text)" }}>{filtered.length}</strong>{" "}
          produk
          {search && ` untuk "${search}"`}
        </p>
      )}

      {/* Product grid */}
      <div
        id="katalog-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {loading ? (
          [...Array(8)].map((_, i) => (
            <div key={i} className="card" style={{ padding: 0, overflow: "hidden" }}>
              <div className="skeleton" style={{ height: "200px", borderRadius: 0 }} />
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div className="skeleton" style={{ height: "16px", width: "70%" }} />
                <div className="skeleton" style={{ height: "12px", width: "90%" }} />
                <div className="skeleton" style={{ height: "12px", width: "60%" }} />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem" }}>
                  <div className="skeleton" style={{ height: "20px", width: "80px" }} />
                  <div className="skeleton" style={{ height: "34px", width: "100px", borderRadius: "8px" }} />
                </div>
              </div>
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: "0 auto 1rem" }}>
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p>Produk tidak ditemukan</p>
          </div>
        ) : (
          filtered.map((b) => (
            <div key={b.id} className="animate-fade-in-up">
              <ProductCard
                barang={b}
                onAdd={() => handleAdd(b)}
                added={addedIds.has(b.id) || cartIds.has(b.id)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}