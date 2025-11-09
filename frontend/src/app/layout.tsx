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

// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { AuthProvider } from "../authContext";
// import LayoutWithAuth from "../app/LayoutWithAuth"; // ✅ client component

// const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// export const metadata: Metadata = {
//   title: "Ghotul-stays",
//   description: "Where Every Story Finds A Home",
//   icons: {
//     icon: "/Images/ghotul-logo.png",
//     shortcut: "/logo.png",
//     apple: "/logo.png",
//   },
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body className={`${inter.variable} font-sans`}>
//         <AuthProvider>
//           <LayoutWithAuth>{children}</LayoutWithAuth>
//         </AuthProvider>
//       </body>
//     </html>
//   );
// }



// 2nd optimized version
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout"; // ✅ Import the wrapper

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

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
      <body className={`${inter.variable} font-sans`}>
        {/* ✅ Use client layout wrapper here */}
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
