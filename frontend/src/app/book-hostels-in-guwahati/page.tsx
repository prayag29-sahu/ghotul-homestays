// // app/page.tsx
import Nav from "../book-hostels-in-guwahati/Components/LandingNavbar";
import MainLanding from "../book-hostels-in-guwahati/Components/MainLanding";
import NavFooter from "../book-hostels-in-guwahati/Components/LandingNavFoot";
import Footer from "@/components/Footer/Footer";

export default function Page() {
    return (
        <>
            <Nav user={null} />
            <MainLanding />
            <Footer />
            <NavFooter />
        </>
    );
}




// "use client";

// import dynamic from "next/dynamic";

// // 🧠 Lazy load heavy components to reduce blocking
// const Nav = dynamic(() => import("../book-hostels-in-guwahati/Components/LandingNavbar"), {
//     ssr: false,
//     loading: () => null,
// });
// const MainLanding = dynamic(() => import("../book-hostels-in-guwahati/Components/MainLanding"), {
//     ssr: false,
//     loading: () => <div className="h-[50vh] bg-[#fdf5ec]" />, // skeleton placeholder
// });
// const Footer = dynamic(() => import("@/components/Footer/Footer"), {
//     ssr: false,
//     loading: () => null,
// });
// const NavFooter = dynamic(() => import("../book-hostels-in-guwahati/Components/LandingNavFoot"), {
//     ssr: false,
//     loading: () => null,
// });

// export default function Page() {
//     return (
//         <>
//             <Nav user={null} />
//             <MainLanding />
//             <Footer />
//             <NavFooter />
//         </>
//     );
// }
