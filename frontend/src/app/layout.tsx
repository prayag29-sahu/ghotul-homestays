/* eslint-disable @next/next/no-sync-scripts */
/* eslint-disable @next/next/next-script-for-ga */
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
      <head>
        {/* ✅ GTM Script (Manual Safe Version) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KTKD63X5');
            `,
          }}
        />
        
      </head>
      <body className={`${inter.variable} font-sans`}>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KTKD63X5"
          height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>
        <AuthProvider>
          <LayoutWithAuth>
            {children}
          </LayoutWithAuth>
        </AuthProvider>
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
      </body>
    </html>
  );
}


