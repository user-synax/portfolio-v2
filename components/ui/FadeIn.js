"use client";

import { useInView } from "@/hooks/useInView";

export function FadeIn({ children, delay = 0, className = "" }) {
    const [ref, isInView] = useInView();
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(12px)",
                transition: `opacity 400ms ease-out ${delay}ms, transform 400ms ease-out ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}
