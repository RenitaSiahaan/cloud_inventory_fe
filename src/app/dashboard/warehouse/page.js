"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function WarehousePage() {
  const [warehouses, setWarehouses] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  async function loadWarehouses() {
    const data = await apiRequest("/warehouse", "GET", null, token);
    setWarehouses(data);
  }

  // CREATE
  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      await apiRequest(
        "/warehouse",
        "POST",
        { name, address },
        token
      );
      setName("");
      setAddress("");
      loadWarehouses();
    } catch (e) {
      setError(e.message);
    }
  }

  // UPDATE
  async function saveEdit(id) {
    try {
      await apiRequest(
        `/warehouse/${id}`,
        "PUT",
        { name, address },
        token
      );
      setEditingId(null);
      setName("");
      setAddress("");
      loadWarehouses();
    } catch (e) {
      alert(e.message);
    }
  }

  // DELETE
  async function removeWarehouse(id) {
    if (!confirm("Yakin hapus gudang ini?")) return;

    try {
      await apiRequest(`/warehouse/${id}`, "DELETE", null, token);
      loadWarehouses();
    } catch (e) {
      alert(e.message);
    }
  }

  useEffect(() => {
    loadWarehouses();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Gudang</h1>

      {error && (
        <div className="mb-4 text-red-600 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}

      {/* FORM TAMBAH GUDANG */}
      <form
        onSubmit={submit}
        className="bg-white p-4 rounded shadow mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            placeholder="Nama Gudang"
            className="border p-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            placeholder="Alamat"
            className="border p-2 rounded"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Tambah Gudang
        </button>
      </form>

      {/* LIST GUDANG */}
      <div className="bg-white shadow rounded">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-2 text-left">Nama Gudang</th>
              <th className="p-2 text-left">Alamat</th>
              <th className="p-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {warehouses.map((w) => (
              <tr key={w.id} className="border-b">
                <td className="p-2">
                  {editingId === w.id ? (
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="border p-1 w-full"
                    />
                  ) : (
                    w.name
                  )}
                </td>

                <td className="p-2">
                  {editingId === w.id ? (
                    <input
                      value={address}
                      onChange={(e) =>
                        setAddress(e.target.value)
                      }
                      className="border p-1 w-full"
                    />
                  ) : (
                    w.address || "-"
                  )}
                </td>

                <td className="p-2 space-x-2">
                  {editingId === w.id ? (
                    <>
                      <button
                        onClick={() => saveEdit(w.id)}
                        className="text-blue-600"
                      >
                        Simpan
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null);
                          setName("");
                          setAddress("");
                        }}
                        className="text-gray-500"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(w.id);
                          setName(w.name);
                          setAddress(w.address || "");
                        }}
                        className="text-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeWarehouse(w.id)}
                        className="text-red-600"
                      >
                        Hapus
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}

            {warehouses.length === 0 && (
              <tr>
                <td
                  colSpan="3"
                  className="p-4 text-center text-gray-500"
                >
                  Belum ada gudang
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
