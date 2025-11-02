// "use client";

// import { useState, useEffect, ReactNode } from "react";
// import SplashScreen from "@/components/Pages/SpashScreen";

// interface ClientLayoutProps {
//     children: ReactNode;
// }

// export default function ClientLayout({ children }: ClientLayoutProps) {
//     const [showSplash, setShowSplash] = useState(true);

//     useEffect(() => {
//         const timer = setTimeout(() => setShowSplash(false), 3000); 
//         return () => clearTimeout(timer);
//     }, []);

//     if (showSplash) return <SplashScreen onFinish={() => setShowSplash(false)} />;

//     return (
//         <main className="font-normal">
//             {children}
//         </main>
//     );
// }


"use client";

import { useState, useEffect, ReactNode } from "react";
import SplashScreen from "@/components/Pages/SpashScreen";

interface ClientLayoutProps {
    children: ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
    const [showSplash, setShowSplash] = useState(true);

    // useEffect(() => {
    //     const timer = setTimeout(() => setShowSplash(false), 1000); 
    //     return () => clearTimeout(timer);
    // }, []);

    if (showSplash) return <SplashScreen onFinish={() => setShowSplash(false)} />;

    return (
        <main className="font-normal">
            {children}
        </main>
    );
}
