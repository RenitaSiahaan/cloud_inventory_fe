"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [error, setError] = useState("");

  // form tambah user
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("warehouse_staff");
  const [warehouseId, setWarehouseId] = useState("");

  // edit state
  const [editingId, setEditingId] = useState(null);
  const [editRole, setEditRole] = useState("");
  const [editWarehouseId, setEditWarehouseId] = useState("");

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  async function loadUsers() {
    const data = await apiRequest("/users", "GET", null, token);
    setUsers(data);
  }

  async function loadWarehouses() {
    const data = await apiRequest("/warehouse", "GET", null, token);
    setWarehouses(data);
  }

  // CREATE USER
  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      await apiRequest(
        "/users",
        "POST",
        { email, password, role, warehouse_id: warehouseId },
        token
      );

      setEmail("");
      setPassword("");
      setWarehouseId("");
      setRole("warehouse_staff");
      loadUsers();
    } catch (e) {
      setError(e.message);
    }
  }

  // UPDATE USER
  async function saveEdit(id) {
    try {
      await apiRequest(
        `/users/${id}`,
        "PUT",
        { role: editRole, warehouse_id: editWarehouseId },
        token
      );
      setEditingId(null);
      loadUsers();
    } catch (e) {
      alert(e.message);
    }
  }

  // DELETE USER
  async function removeUser(id) {
    if (!confirm("Yakin hapus user ini?")) return;

    try {
      await apiRequest(`/users/${id}`, "DELETE", null, token);
      loadUsers();
    } catch (e) {
      alert(e.message);
    }
  }

  useEffect(() => {
    loadUsers();
    loadWarehouses();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">User Gudang</h1>

      {error && (
        <div className="text-red-600 bg-red-50 p-2 mb-4 rounded">
          {error}
        </div>
      )}

      {/* FORM TAMBAH USER */}
      <form
        onSubmit={submit}
        className="bg-white p-4 rounded shadow mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            placeholder="Email"
            className="border p-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            placeholder="Password"
            type="password"
            className="border p-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <select
            className="border p-2"
            value={warehouseId}
            onChange={(e) => setWarehouseId(e.target.value)}
            required
          >
            <option value="">Pilih Gudang</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>

          <select
            className="border p-2"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="warehouse_admin">Admin Gudang</option>
            <option value="warehouse_staff">Staff Gudang</option>
          </select>
        </div>

        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Tambah User
        </button>
      </form>

      {/* TABLE USER */}
      <div className="bg-white shadow rounded">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Role</th>
              <th className="p-2 text-left">Gudang</th>
              <th className="p-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-2">{u.email}</td>

                <td className="p-2">
                  {editingId === u.id ? (
                    <select
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value)}
                      className="border p-1"
                    >
                      <option value="warehouse_admin">Admin</option>
                      <option value="warehouse_staff">Staff</option>
                    </select>
                  ) : (
                    u.role
                  )}
                </td>

                <td className="p-2">
                  {editingId === u.id ? (
                    <select
                      value={editWarehouseId}
                      onChange={(e) =>
                        setEditWarehouseId(e.target.value)
                      }
                      className="border p-1"
                    >
                      {warehouses.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    u.warehouse_name || "-"
                  )}
                </td>

                <td className="p-2 space-x-2">
                  {editingId === u.id ? (
                    <>
                      <button
                        onClick={() => saveEdit(u.id)}
                        className="text-blue-600"
                      >
                        Simpan
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="text-gray-500"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(u.id);
                          setEditRole(u.role);
                          setEditWarehouseId(u.warehouse_id);
                        }}
                        className="text-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeUser(u.id)}
                        className="text-red-600"
                      >
                        Hapus
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="p-4 text-center text-gray-500"
                >
                  Belum ada user
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
