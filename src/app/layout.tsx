import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechLance | Elite Digital Agency",
  description:
    "TechLance is a premium digital agency delivering enterprise-grade solutions in web development, cloud engineering, AI/ML, and digital transformation for startups and Fortune 500 companies.",
  keywords: [
    "TechLance",
    "digital agency",
    "web development",
    "cloud engineering",
    "AI/ML development",
    "UI/UX design",
    "digital transformation",
    "enterprise software",
    "DevOps",
    "mobile app development",
  ],
  authors: [{ name: "TechLance" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "TechLance | Elite Digital Agency",
    description:
      "Premium digital agency delivering enterprise-grade solutions in web development, cloud engineering, AI/ML, and digital transformation.",
    type: "website",
    siteName: "TechLance",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechLance | Elite Digital Agency",
    description:
      "Premium digital agency delivering enterprise-grade solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
