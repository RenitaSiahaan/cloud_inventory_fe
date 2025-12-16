"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const [role, setRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role);
    } catch (e) {
      console.error("Invalid token");
    }
  }, []);

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 font-bold text-lg border-b">
          Cloud Inventory
        </div>

        <nav className="p-4 space-y-1">
          <Link href="/dashboard" className="block p-2 hover:bg-gray-100">
            Dashboard
          </Link>

          <Link href="/dashboard/barang" className="block p-2 hover:bg-gray-100">
            Barang
          </Link>

          <Link href="/dashboard/stok" className="block p-2 hover:bg-gray-100">
            Stok
          </Link>

          {/* KHUSUS TENANT OWNER */}
          {role === "tenant_owner" && (
            <>
              <Link
                href="/dashboard/warehouse"
                className="block p-2 hover:bg-gray-100"
              >
                Gudang
              </Link>

              <Link
                href="/dashboard/users"
                className="block p-2 hover:bg-gray-100"
              >
                User
              </Link>
            </>
          )}

          <hr className="my-2" />

          <button
            onClick={logout}
            className="w-full text-left p-2 hover:bg-red-100 text-red-600"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
