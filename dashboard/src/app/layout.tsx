import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "AI Job Assistant",
  description: "Your intelligent co-pilot for career success.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <main style={{ 
            flexGrow: 1, 
            marginLeft: '280px', 
            padding: '40px',
            minHeight: '100vh',
            maxWidth: 'calc(1600px - 280px)',
            marginRight: 'auto'
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
