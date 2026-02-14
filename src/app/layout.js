import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutClientWrapper from "./components/LayoutClientWrapper"; // you’ll create this
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Growth Port | Grow Your Reach",
  keywords: [
    "Growth Port",
    "Social Media Marketing",
    "SMM",
    "Growth",
    "Digital Marketing",
    "Marketing Services",
    "Business Growth",
    "Social Media Management",
    "Business Marketing Strategies"
  ],
  authors: [{ name: "Riyan Ghouri", url: "https://growthport.vercel.app" }],
  creator: "Growth Port Team",
  openGraph: {
    title: "Growth Port | Grow Your Reach",
    description: "Enhance your business presence with Growth Port’s social media marketing services. Grow your reach, engage customers, and boost your business success.",
    url: "https://growthport.vercel.app",
    siteName: "Growth Port",
  },
  
  description: "Boost your business growth with Growth Port's tailored social media marketing strategies. Drive engagement, increase reach, and grow your brand.",
  
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
       <head> 
      <link rel="icon" href="/logo.png" />
         </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex h-screen`}>
        <LayoutClientWrapper>
          {children}
          <Toaster position="top-right" />
        </LayoutClientWrapper>
      </body>
    </html>
  );
}
