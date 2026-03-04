import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <main>
          <nav style={{ marginBottom: "1rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/">Start</Link>
            <Link href="/antrag">Mitgliedsantrag</Link>
            <Link href="/setup">Setup & DSGVO</Link>
            <Link href="/admin">Admin</Link>
          </nav>
          {children}
        </main>
      </body>
    </html>
  );
}
