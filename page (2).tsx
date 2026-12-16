import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
export default async function Home() {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("username,rating").eq("id", user!.id).single();
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold">Welcome back, {p?.username}</h1>
      <p className="mt-1 text-ink/70">Rating {p?.rating}</p>
      <Link href="/play/bot" className="btn mt-6">Play a bot</Link>
    </div>
  );
}
