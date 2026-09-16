import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell/SiteShell";
import GoogleAnalytics from "@/components/GoogleAnalytics/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-heading",
});

export const metadata = {
  title: "Dunamis Fellowship Arua-U | The Power of God",
  description:
    "A spirit-filled, word-driven ministry raising empowered disciples who walk in God's power and reflect the glory of Jesus Christ.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <GoogleAnalytics />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
