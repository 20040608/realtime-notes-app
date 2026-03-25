import "./globals.css";

export const metadata = {
  title: "Realtime Notes",
  description: "Collaborative notes app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white">{children}</body>
    </html>
  );
}