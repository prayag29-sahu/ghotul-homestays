// app/page.tsx
import Nav from "../landingpage/Components/LandingNavbar";
import MainLanding from "../landingpage/Components/MainLanding";
import NavFooter from "../landingpage/Components/LandingNavFoot";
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
