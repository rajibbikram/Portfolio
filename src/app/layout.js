import { Inter, Space_Grotesk, Poppins } from "next/font/google";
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
    default: "Rajib Bikram Shah - Frontend Developer",
    template: "%s | Rajib Bikram Shah",
  },
  description:
    "Professional portfolio of Rajib Bikram Shah - Frontend Developer specializing in React, Next.js, and modern web technologies. Building exceptional digital experiences.",
  keywords: ["Rajib Bikram Shah", "Frontend Developer", "React Developer", "Next.js", "Web Developer", "Portfolio"],
  authors: [{ name: "Rajib Bikram Shah" }],
  creator: "Rajib Bikram Shah",
  publisher: "Rajib Bikram Shah",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://rajibbikramshah.com.np"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rajibbikramshah.com.np",
    title: "Rajib Bikram Shah - Frontend Developer",
    description: "Professional portfolio of Rajib Bikram Shah - Frontend Developer specializing in React, Next.js, and modern web technologies.",
    siteName: "Rajib Bikram Shah Portfolio",
    images: [
      {
        url: "/image/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Rajib Bikram Shah - Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajib Bikram Shah - Frontend Developer",
    description: "Professional portfolio of Rajib Bikram Shah - Frontend Developer specializing in React, Next.js, and modern web technologies.",
    images: ["/image/profile.jpg"],
    creator: "@rajibbikram",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/image/profile.jpg",
  },
  themeColor: "#2563eb",
};

// ==============================
// JSON-LD STRUCTURED DATA
// ==============================
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rajib Bikram Shah",
  jobTitle: "Frontend Developer",
  url: "https://rajibbikramshah.com.np",
  sameAs: [
    "https://github.com/rajibbikram",
    "https://www.linkedin.com/in/rajib-bikram-shah-55b81326a",
    "https://www.facebook.com/rajib.thakure",
    "https://www.instagram.com/rajib.thakure",
  ],
  email: "shahrajib278@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  description: "Frontend Developer specializing in React, Next.js, and modern web technologies. Building exceptional digital experiences.",
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
    "Web Development",
    "Full Stack Development",
  ],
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>

      <body
        suppressHydrationWarning
        className="antialiased bg-black text-white"
      >
        <Background />

        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}