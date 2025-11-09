// app/page.tsx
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
