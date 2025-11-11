// "use client";

// import { ReactNode } from "react";
// import { useAuth } from "../authContext";
// import HomeLayout from "./Homelayout";
// import Navbar from "@/components/Navbar/Navbar";
// import Footer from "@/components/Footer/Footer";
// import NavFoot from "@/components/Footer/ResponsiveNavFoot";

// interface LayoutWithAuthProps {
//     children: ReactNode;
// }

// export default function LayoutWithAuth({ children }: LayoutWithAuthProps) {
//     const { user } = useAuth();

//     return (
//         <HomeLayout>
//             {/* Navbar always renders */}
//             <Navbar user={user} />
//             {children}
//             <NavFoot />
//             <Footer />
//         </HomeLayout>
//     );
// }



// 1st working version without optimized

"use client";

import { ReactNode } from "react";
import { useAuth } from "../authContext";
import HomeLayout from "./Homelayout";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import NavFoot from "@/components/Footer/ResponsiveNavFoot";
import { usePathname } from "next/navigation";

interface LayoutWithAuthProps {
    children: ReactNode;
}

export default function LayoutWithAuth({ children }: LayoutWithAuthProps) {
    const { user } = useAuth();
    const pathname = usePathname();

    // ✅ Hide Navbar & NavFoot only on Landing Page
    const hideNavbarAndNavFootAndFooter = pathname === "/book-hostels-in-guwahati" ;

    return (
        <HomeLayout>
            {/* ✅ Show Navbar everywhere except landing */}
            {!hideNavbarAndNavFootAndFooter && <Navbar user={user} />}

            {/* Page Content */}
            {children}

            {/* ✅ Show NavFoot everywhere except landing */}
            {!hideNavbarAndNavFootAndFooter && <NavFoot />}

            {/* ✅ Always show Footer */}
            {!hideNavbarAndNavFootAndFooter && <Footer />}

        </HomeLayout>
    );
}




// 2nd optimized version

// "use client";

// import { ReactNode } from "react";
// import dynamic from "next/dynamic";
// import { useAuth } from "../authContext";
// import HomeLayout from "./Homelayout";
// import { usePathname } from "next/navigation";

// const Navbar = dynamic(() => import("@/components/Navbar/Navbar"), {
//     ssr: false,
//     loading: () => null,
// });
// const Footer = dynamic(() => import("@/components/Footer/Footer"), {
//     ssr: false,
//     loading: () => null,
// });
// const NavFoot = dynamic(() => import("@/components/Footer/ResponsiveNavFoot"), {
//     ssr: false,
//     loading: () => null,
// });

// interface LayoutWithAuthProps {
//     children: ReactNode;
// }

// export default function LayoutWithAuth({ children }: LayoutWithAuthProps) {
//     const { user } = useAuth();
//     const pathname = usePathname();

//     // ✅ Hide Navbar & NavFoot only on Landing Page
//     const hideNavbarAndNavFootAndFooter = pathname === "/book-hostels-in-guwahati";

//     return (
//         <HomeLayout>
//             {/* ✅ Lazy-load Navbar & Footer */}
//             {!hideNavbarAndNavFootAndFooter && <Navbar user={user} />}
//             {children}
//             {!hideNavbarAndNavFootAndFooter && <NavFoot />}
//             {!hideNavbarAndNavFootAndFooter && <Footer />}
//         </HomeLayout>
//     );
// }
