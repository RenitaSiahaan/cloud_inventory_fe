"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function BarangPage() {
  const router = useRouter();
  const [barang, setBarang] = useState([]);
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [satuan, setSatuan] = useState("");
  const [error, setError] = useState("");

  async function loadBarang() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      const data = await apiRequest("/barang", "GET", null, token);
      setBarang(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");

      await apiRequest(
        "/barang",
        "POST",
        {
          nama_barang: nama,
          kategori,
          satuan,
        },
        token
      );

      setNama("");
      setKategori("");
      setSatuan("");
      loadBarang();
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadBarang();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Data Barang</h1>

      {error && <p className="text-red-600 mb-3">{error}</p>}

      {/* Form tambah barang */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Nama Barang"
            className="border p-2 rounded"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Kategori"
            className="border p-2 rounded"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          />

          <input
            type="text"
            placeholder="Satuan"
            className="border p-2 rounded"
            value={satuan}
            onChange={(e) => setSatuan(e.target.value)}
          />
        </div>

        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Tambah Barang
        </button>
      </form>

      {/* Tabel barang */}
      <div className="bg-white rounded shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-2 text-left">Nama</th>
              <th className="p-2 text-left">Kategori</th>
              <th className="p-2 text-left">Satuan</th>
            </tr>
          </thead>
          <tbody>
            {barang.map((b) => (
              <tr key={b.id} className="border-b">
                <td className="p-2">{b.nama_barang}</td>
                <td className="p-2">{b.kategori || "-"}</td>
                <td className="p-2">{b.satuan || "-"}</td>
              </tr>
            ))}

            {barang.length === 0 && (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  Belum ada barang
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
