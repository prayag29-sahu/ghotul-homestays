"use client";

import { ReactNode } from "react";
import { useAuth } from "../authContext";
import HomeLayout from "./Homelayout";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
// import NavFoot from "@/components/Footer/ResponsiveNavFoot";

interface LayoutWithAuthProps {
    children: ReactNode;
}

export default function LayoutWithAuth({ children }: LayoutWithAuthProps) {
    const { user } = useAuth();

    return (
        <HomeLayout>
            {/* Navbar always renders */}
            <Navbar user={user} />
            {children}
            {/* <NavFoot /> */}
            <Footer />
        </HomeLayout>
    );
}
