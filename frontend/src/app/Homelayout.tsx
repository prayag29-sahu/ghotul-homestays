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



// splashscreen globally
// "use client";

// import { useState, useEffect, ReactNode } from "react";
// import SplashScreen from "@/components/Pages/SpashScreen";

// interface ClientLayoutProps {
//     children: ReactNode;
// }

// export default function ClientLayout({ children }: ClientLayoutProps) {
//     const [showSplash, setShowSplash] = useState(true);

//     if (showSplash) return <SplashScreen onFinish={() => setShowSplash(false)} />;

//     return (
//         <main className="font-normal">
//             {children}
//         </main>
//     );
// }


// splashscreen only on home page 
"use client";

import { useState, useEffect, ReactNode } from "react";
import { usePathname } from "next/navigation";
import SplashScreen from "@/components/Pages/SpashScreen";

interface ClientLayoutProps {
    children: ReactNode;
}

export default function HomeLayout({ children }: ClientLayoutProps) {
    const [showSplash, setShowSplash] = useState(true);
    const pathname = usePathname();

    // ✅ Show splash only on homepage "/"
    const shouldSkipSplash = pathname !== "/";

    // If it's NOT homepage → directly render content (skip splash)
    if (shouldSkipSplash) {
        return <main className="font-normal">{children}</main>;
    }

    // ✅ If homepage, control splash visibility
    if (showSplash) {
        return <SplashScreen onFinish={() => setShowSplash(false)} />;
    }

    // ✅ After splash finished → show main content
    return <main className="font-normal">{children}</main>;
}
