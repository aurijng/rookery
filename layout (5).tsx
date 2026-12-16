import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
const font = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans" });
export const metadata = { title: "Rookery", description: "A private chess community.", robots: { index: false, follow: false } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={font.variable}>{children}</body></html>;
}
