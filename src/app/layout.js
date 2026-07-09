import { Inter, Space_Grotesk, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Background from "@/components/Background";

// ==============================
// FONTS
// ==============================
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

// ==============================
// METADATA
// ==============================
export const metadata = {
  title: {
    default: "Rajib Bikram Shah - Portfolio",
    template: "%s | Rajib Bikram Shah",
  },
  description:
    "Professional portfolio of Rajib Bikram Shah - Web Developer & Designer",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/image/profile.jpg",
  },
  themeColor: "#2563eb",
};

// ==============================
// VIEWPORT (FIXED)
// ==============================
export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// ==============================
// ROOT LAYOUT
// ==============================
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${poppins.variable} scroll-smooth`}
    >
      <body className="antialiased bg-black text-white">
        {/* Background UI */}
        <Background />

        {/* Main Content */}
        <main className="relative z-10">{children}</main>

        {/* Google AdSense */}
        <Script
          id="google-adsense"
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5511490636642140"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}