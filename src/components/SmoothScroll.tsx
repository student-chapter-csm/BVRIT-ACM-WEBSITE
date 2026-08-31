import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

interface SmoothScrollProps {
    children?: React.ReactNode;
}

// Check if device is low-end based on hardware concurrency
const isLowEndDevice = () => {
    return navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 2 : false;
};

const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
    const lenisRef = useRef<Lenis | null>(null);
    const location = useLocation();

    useEffect(() => {
        // Disable smooth scrolling on registration/admin routes
        const isRegistrationRoute = location.pathname.startsWith('/register/');
        const isAdminRoute = location.pathname.startsWith('/admin');

        // Disable on low-end devices or special routes
        if (isLowEndDevice() || isRegistrationRoute || isAdminRoute) {
            // Clean up any existing Lenis instance
            if (lenisRef.current) {
                lenisRef.current.destroy();
                lenisRef.current = null;
            }
            return;
        }

        // Initialize Lenis
        const lenis = new Lenis({
            duration: 0.5,
            easing: (t) => 1 - Math.pow(1 - t, 3), // Faster, snappier easing
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 0.8,
            touchMultiplier: 1.5,
        });

        lenisRef.current = lenis;

        // Animation frame loop
        const raf = (time: number) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };

        requestAnimationFrame(raf);

        // Cleanup
        return () => {
            lenis.destroy();
        };
    }, [location.pathname]);

    return <>{children}</>;
};

export default SmoothScroll;
