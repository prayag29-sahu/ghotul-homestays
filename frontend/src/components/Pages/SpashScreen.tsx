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
        }, 5000);

        return () => clearTimeout(finishTimer);
    }, [onFinish]);

    return (
        <div className="light-brown-bg h-screen w-screen relative overflow-hidden">
            {/* Fullscreen Image with ease-out zoom animation */}
            <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 5, ease: 'easeOut' }}
            >
                <img
                    src={isMobile ? "/Images/moboimg.jpg" : "/Images/deskimg.jpg"}
                    alt="Splash"
                    className="w-full h-full object-cover"
                />
            </motion.div>
        </div>
    );
}
