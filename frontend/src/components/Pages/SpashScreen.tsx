// /* eslint-disable @next/next/no-img-element */

// 'use client';

// import { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';

// interface SplashScreenProps {
//     onFinish?: () => void;
// }

// export default function SplashScreen({ onFinish }: SplashScreenProps) {
//     const [isMobile, setIsMobile] = useState(false);

//     useEffect(() => {
//         const handleResize = () => setIsMobile(window.innerWidth <= 768);
//         handleResize();
//         window.addEventListener('resize', handleResize);
//         return () => window.removeEventListener('resize', handleResize);
//     }, []);

//     useEffect(() => {
//         const finishTimer = setTimeout(() => {
//             onFinish?.();
//         }, 5000);

//         return () => clearTimeout(finishTimer);
//     }, [onFinish]);

//     return (
//         <div className="light-brown-bg h-screen w-screen relative overflow-hidden">
//             {/* Fullscreen Image with ease-out zoom animation */}
//             <motion.div
//                 className="absolute inset-0"
//                 initial={{ scale: 1 }}
//                 animate={{ scale: 1.1 }}
//                 transition={{ duration: 5, ease: 'easeOut' }}
//             >
//                 <img
//                     src={isMobile ? "/Images/moboimg.jpg" : "/Images/deskimg.jpg"}
//                     alt="Splash"
//                     className="w-full h-full object-cover"
//                 />
//             </motion.div>
//         </div>
//     );
// }



/* eslint-disable @next/next/no-img-element */

'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SplashScreenProps {
    onFinish?: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const finishTimer = setTimeout(() => {
            onFinish?.();
        }, 2500);

        return () => clearTimeout(finishTimer);
    }, [onFinish]);

    return (
        <div className="light-brown-bg h-screen w-screen relative overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
            >
                <img
                    src={isMobile ? "/Images/moboimg.jpg" : "/Images/deskimg.jpg"}
                    alt="Splash"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Tagline Text */}
            <motion.div
                className="absolute bottom-[33%] text-center px-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
            >
                <p className="brown-text font-semibold text-xl md:text-3xl tracking-wide drop-shadow-lg">
                    Redefining The Hostel Experience For Today’s Traveler
                </p>
            </motion.div>
        </div>
    );
}
