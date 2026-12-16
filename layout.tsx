import Link from "next/link";
import { Swords, Home, LogOut } from "lucide-react";
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <nav className="flex gap-1 border-b border-line bg-panel p-2 md:w-56 md:flex-col md:border-b-0 md:border-r md:p-4">
        <span className="hidden px-2 pb-4 text-xl font-semibold md:block">Rookery</span>
        <Link className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-paper" href="/"><Home size={18} />Home</Link>
        <Link className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-paper" href="/play/bot"><Swords size={18} />Play a bot</Link>
        <form action="/auth/signout" method="post" className="md:mt-auto"><button className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-paper"><LogOut size={18} />Log out</button></form>
      </nav>
      <main className="flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
