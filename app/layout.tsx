import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageLoader from "@/components/PageLoader";

export const metadata: Metadata = {
  title: "ALFARZO DATES & NUTS | Premium Dates, Dry Fruits & Chocolates",
  description: "Discover premium dates, dry fruits, chocolates, Kunafa chocolates, snacks and beautiful gift hampers at ALFARZO DATES & NUTS, Manjakkal, Cherpulassery.",
  keywords: "Alfarzo Dates and Nuts, Dates Cherpulassery, Dry Fruits Cherpulassery, Chocolates Cherpulassery, Kunafa Chocolate Cherpulassery, Gift Hampers Cherpulassery, Premium Dates Kerala, Dry Fruits Kerala, Chocolate Gifts Kerala",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-cream text-text-dark antialiased">
        <PageLoader />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
