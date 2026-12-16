"use client";
import { useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [f, setF] = useState({ username: "", email: "", password: "", invite: "" });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const sb = supabaseBrowser();
    if (mode === "login") {
      const { error } = await sb.auth.signInWithPassword({ email: f.email, password: f.password });
      if (error) setMsg({ ok: false, text: error.message }); else window.location.href = "/";
    } else {
      // The invite code is validated by a database trigger, so it cannot be skipped from the browser.
      const { error } = await sb.auth.signUp({
        email: f.email, password: f.password,
        options: { emailRedirectTo: `${location.origin}/auth/callback`, data: { username: f.username.trim().toLowerCase(), invite_code: f.invite.trim() } },
      });
      setMsg(error ? { ok: false, text: error.message.includes("Database error") ? "That invite code or username isn't valid." : error.message }
                   : { ok: true, text: "Check your email and open the verification link to finish." });
    }
    setBusy(false);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Rookery</h1>
      <form onSubmit={submit} className="flex flex-col gap-3">
        {mode === "register" && <>
          <input placeholder="Username" value={f.username} onChange={set("username")} required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]+" />
          <input placeholder="Invite code" value={f.invite} onChange={set("invite")} required />
        </>}
        <input type="email" placeholder="Email" value={f.email} onChange={set("email")} required />
        <input type="password" placeholder="Password (8+ characters)" value={f.password} onChange={set("password")} required minLength={8} />
        <button className="btn" disabled={busy}>{mode === "login" ? "Log in" : "Create account"}</button>
        {msg && <p role="status" className={msg.ok ? "text-green-600" : "text-red-600"}>{msg.text}</p>}
      </form>
      <Link className="text-sm text-accent" href={mode === "login" ? "/register" : "/login"}>
        {mode === "login" ? "Have an invite code? Register" : "Already registered? Log in"}
      </Link>
    </main>
  );
}
