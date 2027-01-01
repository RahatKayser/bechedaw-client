import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";

export const metadata = {
  title: { default: "Bechedaw.com: buy and sell pre-owned goods", template: "%s | Bechedaw.com" },
  description: "Community marketplace for pre-owned goods with verified sellers and secure payment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="bechedaw">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Hind+Siliguri:wght@400;500;600&display=swap" />
      </head>
      <body className="flex min-h-screen flex-col bg-base-200 font-sans">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Assistant />
        </Providers>
      </body>
    </html>
  );
}
