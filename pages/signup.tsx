import React, { useState } from "react";
import { api } from "../lib/api";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    try {
      const data = await api("/register/", {
        method: "POST",
        body: JSON.stringify({ email, phone }),
      });
      localStorage.setItem("phone", phone);
      setMsg(`Signup successful. User ID: ${data.id}`);
    } catch (err: any) {
      setMsg("Signup failed: " + (err?.message || "error"));
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow max-w-sm w-full">
        <h2 className="text-xl font-bold mb-6">Sign Up</h2>
        <input className="w-full p-3 border rounded mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="w-full p-3 border rounded mb-4" placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} required />
        <button className="w-full bg-black text-white p-3 rounded">Sign Up</button>
        {msg && <p className="mt-3 text-center">{msg}</p>}
      </form>
    </main>
  );
}
