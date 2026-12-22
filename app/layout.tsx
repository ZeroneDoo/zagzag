import "@fontsource-variable/manrope/index.css";
import "./globals.css";
export const metadata = {
  title: "Zagzag — Sistem Informasi Manajemen Rumah Sakit",
  description:
    "Jelajahi simulasi pelayanan rumah sakit dari pendaftaran hingga pembayaran.",
  icons: { icon: "/brand/zagzag-icon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
