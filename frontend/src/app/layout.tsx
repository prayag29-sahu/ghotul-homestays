// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import HomeLayout from "./Homelayout";
// import Navbar from "@/components/Navbar/Navbar";
// import Footer from "@/components/Footer/Footer";
// import { AuthProvider, useAuth } from "@/authContext";
// // import NavFoot from "@/components/Footer/ResponsiveNavFoot"



// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// export const metadata: Metadata = {
//   title: "Ghotul-Homestays",
//   description: "Where Every Story Finds A Home",
//   icons: {
//     icon: "/Images/ghotul-logo.png", // web logo
//     shortcut: "/logo.png",           // shortcut icon
//     apple: "/logo.png",              // iOS devices ke liye
//   },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className={`${inter.variable} font-sans`}>
//         <AuthProvider>
//           <HomeLayout>
//             <Navbar user={null} /> {/* remove user={null} */}
//             {children}
//             <Footer />
//           </HomeLayout>
//         </AuthProvider>
//       </body>
//     </html>
//   );
// }



// 1st working version without optimized

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../authContext";
import LayoutWithAuth from "../app/LayoutWithAuth"; // ✅ client component
import { GoogleTagManager } from "@next/third-parties/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ghotul-stays",
  description: "Where Every Story Finds A Home",
  icons: {
    icon: "/Images/ghotul-logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KTKD63X5" />
      <body className={`${inter.variable} font-sans`}>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KTKD63X5"
          height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>
        <AuthProvider>
          <LayoutWithAuth>{children}</LayoutWithAuth>
        </AuthProvider>
      </body>
    </html>
  );
}


