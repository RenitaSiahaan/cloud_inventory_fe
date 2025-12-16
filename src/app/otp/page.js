"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";

export default function OtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("login_email");
    if (!savedEmail) {
      router.push("/login");
    } else {
      setEmail(savedEmail);
    }
  }, [router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await apiRequest("/auth/verify-login", "POST", {
        email,
        otp,
      });

      localStorage.setItem("token", data.token);
      localStorage.removeItem("login_email");

      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96"
      >
        <h1 className="text-xl font-bold mb-4 text-center">
          Verifikasi OTP
        </h1>

        {error && (
          <p className="text-red-600 mb-3 text-sm">{error}</p>
        )}

        <input
          type="text"
          placeholder="Masukkan OTP"
          className="w-full border p-2 mb-4 rounded"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button
          disabled={loading}
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          {loading ? "Verifikasi..." : "Verifikasi"}
        </button>
      </form>
    </div>
  );
}
