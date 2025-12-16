"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function StokPage() {
  const router = useRouter();
  const [barang, setBarang] = useState([]);
  const [history, setHistory] = useState([]);
  const [barangId, setBarangId] = useState("");
  const [type, setType] = useState("masuk");
  const [qty, setQty] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    loadBarang();
    loadHistory();
  }, []);

  async function loadBarang() {
    try {
      const data = await apiRequest("/barang", "GET", null, token);
      setBarang(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadHistory() {
    try {
      const data = await apiRequest("/stok", "GET", null, token);
      setHistory(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await apiRequest(
        "/stok",
        "POST",
        {
          barang_id: barangId,
          type,
          qty: Number(qty),
          note,
        },
        token
      );

      setQty("");
      setNote("");
      loadHistory();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Stok Barang</h1>

      {error && <p className="text-red-600 mb-3">{error}</p>}

      {/* Form Stok */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            className="border p-2 rounded"
            value={barangId}
            onChange={(e) => setBarangId(e.target.value)}
            required
          >
            <option value="">Pilih Barang</option>
            {barang.map((b) => (
              <option key={b.id} value={b.id}>
                {b.nama_barang}
              </option>
            ))}
          </select>

          <select
            className="border p-2 rounded"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="masuk">Masuk</option>
            <option value="keluar">Keluar</option>
          </select>

          <input
            type="number"
            placeholder="Jumlah"
            className="border p-2 rounded"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Keterangan"
            className="border p-2 rounded"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
          Simpan
        </button>
      </form>

      {/* History */}
      <div className="bg-white rounded shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-2 text-left">Barang</th>
              <th className="p-2 text-left">Tipe</th>
              <th className="p-2 text-left">Jumlah</th>
              <th className="p-2 text-left">Keterangan</th>
              <th className="p-2 text-left">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h) => (
              <tr key={h.id} className="border-b">
                <td className="p-2">{h.nama_barang}</td>
                <td className="p-2 capitalize">{h.type}</td>
                <td className="p-2">{h.qty}</td>
                <td className="p-2">{h.note || "-"}</td>
                <td className="p-2 text-sm text-gray-500">
                  {new Date(h.created_at).toLocaleString()}
                </td>
              </tr>
            ))}

            {history.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  Belum ada transaksi
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
