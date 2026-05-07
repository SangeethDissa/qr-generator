import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrismQR — Premium QR Code Generator",
  description:
    "Create permanent, static QR codes from text or URLs with custom colors, live preview, and PNG/SVG downloads.",
  applicationName: "PrismQR",
  keywords: [
    "QR code generator",
    "static QR code",
    "download QR PNG",
    "download QR SVG",
    "custom QR code"
  ],
  openGraph: {
    title: "PrismQR — Premium QR Code Generator",
    description:
      "Fast, privacy-friendly QR generation with modern styling and no-expiration static QR codes.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
