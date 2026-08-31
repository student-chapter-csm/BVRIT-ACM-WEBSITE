import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
    children: React.ReactNode;
    width?: 'fit-content' | '100%';
    direction?: 'up' | 'down' | 'left' | 'right';
    delay?: number;
    className?: string;
    duration?: number;
}

export const Reveal: React.FC<RevealProps> = ({
    children,
    width = 'fit-content',
    direction = 'up',
    delay = 0,
    className = "",
    duration = 500
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.unobserve(ref.current);
        };
    }, []);

    const getTransform = () => {
        if (isVisible) return 'translate(0, 0)';
        switch (direction) {
            case 'up': return 'translateY(20px)';
            case 'down': return 'translateY(-20px)';
            case 'left': return 'translateX(20px)';
            case 'right': return 'translateX(-20px)';
            default: return 'translateY(20px)';
        }
    };

    return (
        <div
            ref={ref}
            className={className}
            style={{
                width,
                position: 'relative',
                opacity: isVisible ? 1 : 0,
                transform: getTransform(),
                transition: `all ${duration}ms cubic-bezier(0.5, 0, 0, 1) ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
};
