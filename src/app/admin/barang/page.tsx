"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/axios";

interface Barang {
  id: number;
  nama_barang: string;
  deskripsi: string;
  harga: number;
  stok: number;
  image: string;
}

const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_URL || "https://learn.smktelkom-mlg.sch.id/toko/images/";
const PLACEHOLDER_IMAGE = "https://placehold.co/400x300/f8fafc/2563eb?text=No+Image";

// Helper untuk membersihkan path gambar dari duplikasi "images/"
const getImageUrl = (imagePath: string) => {
  if (!imagePath) return PLACEHOLDER_IMAGE;
  let clean = imagePath;
  if (clean.startsWith("images/")) {
    clean = clean.substring(7); // buang "images/"
  }
  return `${IMAGE_BASE}${clean}`;
};

export default function AdminBarangPage() {
  const [barang, setBarang] = useState<Barang[]>([]);
  const [filteredBarang, setFilteredBarang] = useState<Barang[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null); // 👈 state error ditambahkan
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Barang | null>(null);
  const [formData, setFormData] = useState({
    nama_barang: "",
    deskripsi: "",
    harga: "",
    stok: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const fetchBarang = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/admin/getbarang");
      const data = res.data?.data || res.data || [];
      setBarang(Array.isArray(data) ? data : []);
      setFilteredBarang(Array.isArray(data) ? data : []);
    } catch (err: any) {
      console.error("Fetch error:", err);
      const errorMsg = err.response?.data?.message || err.message || "Gagal mengambil data barang";
      setError(errorMsg);
      showMessage("error", errorMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBarang();
  }, []);

  useEffect(() => {
    const filtered = barang.filter((item) =>
      item.nama_barang.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredBarang(filtered);
  }, [search, barang]);

  const showMessage = (type: "success" | "error", text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({ nama_barang: "", deskripsi: "", harga: "", stok: "" });
    setImageFile(null);
    setImagePreview(null);
    setModalOpen(true);
  };

  const openEditModal = (item: Barang) => {
    setEditingItem(item);
    setFormData({
      nama_barang: item.nama_barang,
      deskripsi: item.deskripsi,
      harga: item.harga.toString(),
      stok: item.stok.toString(),
    });
    setImageFile(null);
    setImagePreview(null);
    setModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setImageFile(null);
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      const formBody = new FormData();
      formBody.append("nama_barang", formData.nama_barang);
      formBody.append("deskripsi", formData.deskripsi);
      formBody.append("harga", formData.harga);
      formBody.append("stok", formData.stok);
      if (imageFile) formBody.append("image", imageFile);

      if (editingItem) {
        await api.post(`/admin/updatebarang/${editingItem.id}`, formBody);
        showMessage("success", "Barang berhasil diperbarui");
      } else {
        await api.post("/admin/insertbarang", formBody);
        showMessage("success", "Barang baru berhasil ditambahkan");
      }
      setModalOpen(false);
      fetchBarang();
    } catch (error: any) {
      showMessage("error", error.response?.data?.message || "Terjadi kesalahan");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus barang ini? Aksi tidak dapat dibatalkan.")) return;
    try {
      // await api.delete(`/admin/deletebarang/${id}`);
      showMessage("error", "Fitur hapus sementara dinonaktifkan");
    } catch (error) {
      showMessage("error", "Gagal menghapus barang");
    }
  };

  const totalStok = barang.reduce((sum, item) => sum + item.stok, 0);
  const lowStock = barang.filter((item) => item.stok <= 5 && item.stok > 0).length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div style={{ padding: "2rem", overflowY: "auto", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Header dengan sapaan dan tanggal (seperti dashboard) */}
      <div className="animate-fade-in-up" style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "var(--font-grotesk)", fontSize: "1.75rem", fontWeight: 700, color: "var(--text)" }}>
          Manajemen <span className="gradient-text">Produk</span>
        </h1>
        <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>
          Kelola semua produk toko Anda dengan mudah
        </p>
      </div>

      {/* Stat Cards - 3 kolom, mirip dashboard */}
      <div
        className="animate-fade-in-up"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.25rem",
          marginBottom: "2rem",
        }}
      >
        <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", position: "relative", overflow: "hidden" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            </svg>
          </div>
          <div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Total Produk</p>
            {loading ? (
              <div className="skeleton" style={{ width: "60px", height: "28px", marginTop: "4px" }} />
            ) : (
              <p style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-grotesk)" }}>{barang.length}</p>
            )}
          </div>
          <div style={{ position: "absolute", right: "-20px", top: "-20px", width: "80px", height: "80px", borderRadius: "50%", background: "rgba(99,102,241,0.2)", opacity: 0.1 }} />
        </div>

        <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", position: "relative", overflow: "hidden" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "rgba(16,185,129,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Total Stok</p>
            {loading ? (
              <div className="skeleton" style={{ width: "60px", height: "28px", marginTop: "4px" }} />
            ) : (
              <p style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-grotesk)" }}>{totalStok}</p>
            )}
          </div>
          <div style={{ position: "absolute", right: "-20px", top: "-20px", width: "80px", height: "80px", borderRadius: "50%", background: "rgba(16,185,129,0.2)", opacity: 0.1 }} />
        </div>

        <div className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", position: "relative", overflow: "hidden" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "rgba(245,158,11,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Stok Menipis</p>
            {loading ? (
              <div className="skeleton" style={{ width: "60px", height: "28px", marginTop: "4px" }} />
            ) : (
              <p style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-grotesk)" }}>{lowStock}</p>
            )}
          </div>
          <div style={{ position: "absolute", right: "-20px", top: "-20px", width: "80px", height: "80px", borderRadius: "50%", background: "rgba(245,158,11,0.2)", opacity: 0.1 }} />
        </div>
      </div>

      {/* Search & Add Bar */}
<div className="animate-fade-in-up" style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
    <div className="relative" style={{ width: "100%", maxWidth: "320px" }}>
      {/* Ikon Search di kiri */}
      <svg
        className="absolute right-6 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        placeholder="Cari produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input-field w-full pl-10"
      />
    </div>
    <button onClick={openCreateModal} className="btn-primary flex items-center gap-2 px-4 py-2">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
      Tambah Produk
    </button>
  </div>
</div>

      {/* Alert */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`mb-4 p-3 rounded-xl ${
              message.type === "success"
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error state */}
      {error && !loading && (
        <div className="bg-red-100 border border-red-300 text-red-800 p-4 rounded-xl mb-4">
          <strong>Error:</strong> {error}
          <button
            onClick={fetchBarang}
            className="ml-4 px-3 py-1 bg-red-200 hover:bg-red-300 rounded text-sm font-medium transition"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Grid Produk */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : filteredBarang.length === 0 ? (
        <div className="text-center py-16 glass rounded-2xl">
          <svg className="w-16 h-16 mx-auto text-[var(--text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p className="text-[var(--text-muted)]">Belum ada produk. Tambahkan produk baru!</p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredBarang.map((item) => {
            const imageUrl = getImageUrl(item.image);
            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="card group p-0 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden bg-[var(--elevated)]">
                  <img
                    src={imageUrl}
                    alt={item.nama_barang}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
                    }}
                  />
                  {item.stok <= 5 && item.stok > 0 && (
                    <span className="absolute top-2 right-2 badge badge-warning">Sisa {item.stok}</span>
                  )}
                  {item.stok === 0 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="badge badge-danger text-white bg-red-600">Stok Habis</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-[var(--text)] mb-1 line-clamp-1">{item.nama_barang}</h3>
                  <p className="text-sm text-[var(--text-muted)] mb-2 line-clamp-2">{item.deskripsi}</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xl font-bold text-primary-600">
                      Rp {item.harga.toLocaleString("id-ID")}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-2 rounded-full bg-[var(--card)] text-[var(--text-muted)] hover:bg-primary-100 transition-colors"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-full bg-[var(--card)] text-[var(--text-muted)] hover:bg-red-100 transition-colors"
                        title="Hapus"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Modal Tambah/Edit - sama persis */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 400 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-[var(--text)]">
                    {editingItem ? "Edit Produk" : "Tambah Produk Baru"}
                  </h2>
                  <button onClick={() => setModalOpen(false)} className="text-[var(--text-muted)] hover:text-[var(--text)]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1">Nama Barang</label>
                    <input type="text" name="nama_barang" value={formData.nama_barang} onChange={handleInputChange} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1">Deskripsi</label>
                    <textarea name="deskripsi" value={formData.deskripsi} onChange={handleInputChange} rows={3} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1">Harga (Rp)</label>
                    <input type="number" name="harga" value={formData.harga} onChange={handleInputChange} className="input-field" required min="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1">Stok</label>
                    <input type="number" name="stok" value={formData.stok} onChange={handleInputChange} className="input-field" required min="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1">Gambar</label>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" />
                    {imagePreview && <div className="mt-2"><img src={imagePreview} alt="Preview" className="w-20 h-20 object-cover rounded-lg" /></div>}
                    {editingItem && !imagePreview && <p className="text-xs text-[var(--text-muted)] mt-1">Kosongkan jika tidak ingin mengubah gambar</p>}
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setModalOpen(false)} className="btn-ghost px-4 py-2">Batal</button>
                    <button type="submit" className="btn-primary px-6 py-2" disabled={submitLoading}>
                      {submitLoading ? "Menyimpan..." : editingItem ? "Update" : "Simpan"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}