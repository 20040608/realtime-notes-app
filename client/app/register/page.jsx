"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      router.push("/login");
    } catch {
      alert("Register error");
    }
  };

  return (
    <main className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-white">
      <div className="w-[380px] rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-blue-600">
          Create Account 
        </h1>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="mb-3 w-full rounded-lg border bg-slate-50 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="mb-3 w-full rounded-lg border bg-slate-50 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="mb-4 w-full rounded-lg border bg-slate-50 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={register}
          className="w-full rounded-lg bg-blue-500 py-2 text-white transition hover:bg-blue-600"
        >
          Register
        </button>
      </div>
    </main>
  );
}