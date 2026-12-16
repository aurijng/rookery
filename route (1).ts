import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
// Email-verification link lands here and exchanges the code for a session.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (code) await supabaseServer().auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL("/", url.origin));
}
