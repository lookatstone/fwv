"use client";

import { useEffect, useState } from "react";

type Row = {
  id: string;
  fullName: string;
  email: string;
  membershipType: string;
  status: string;
  lastPaymentStatus: string | null;
  createdAt: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [q, setQ] = useState("");
  const [auth, setAuth] = useState(false);

  async function login() {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      setAuth(true);
      fetchRows();
    }
  }

  async function fetchRows(search = q) {
    const res = await fetch(`/api/admin/applications?q=${encodeURIComponent(search)}`);
    if (res.status === 401) return;
    const data = await res.json();
    setRows(data.rows || []);
    setAuth(true);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuth(false);
    setRows([]);
  }

  useEffect(() => {
    fetchRows("");
  }, []);

  if (!auth) {
    return (
      <section className="card">
        <h1>Admin Login</h1>
        <input type="password" placeholder="Admin-Passwort" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={login}>Einloggen</button>
      </section>
    );
  }

  return (
    <section className="card">
      <h1>Admin-Dashboard</h1>
      <div className="grid grid-2">
        <input placeholder="Suche nach Name, E-Mail, ID" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="secondary" onClick={() => fetchRows()}>Suchen</button>
      </div>
      <p>
        <a href="/api/admin/export">CSV Export</a> · <button className="secondary" onClick={logout}>Logout</button>
      </p>
      <table className="table" aria-label="Anträge">
        <thead><tr><th>ID</th><th>Name</th><th>E-Mail</th><th>Typ</th><th>Status</th><th>Zahlung</th></tr></thead>
        <tbody>
          {rows.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.fullName}</td><td>{r.email}</td><td>{r.membershipType}</td><td>{r.status}</td><td>{r.lastPaymentStatus || "-"}</td></tr>)}
        </tbody>
      </table>
    </section>
  );
}
