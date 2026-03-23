import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Sankar | Portfolio",
  description: "AI Systems, Security & Interactive Architectures",
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-black text-white antialiased`}
      >
        <Navbar />
        {children}
        {/* <div className='absolute inset-0 pointer-events-none bg-gradient-to-b from-black via-zinc-900 to-black' />
        <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.1),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,0.1),transparent_40%)]' />
        <div className='absolute inset-0 noise pointer-events-none' /> */}
        <Footer />
      </body>
    </html>
  );
}
