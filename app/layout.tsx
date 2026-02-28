import { Pridi } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const pridi = Pridi({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "ThaiCraft Market",
  description: "เว็บขายของออนไลน์",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={pridi.className}>
      <body className="antialiased scroll-smooth">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
