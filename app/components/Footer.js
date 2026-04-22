"use client";
import { useEffect, useRef } from "react";

export default function Footer() {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const el = ref.current;

        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition =
            "opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)";

        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.style.opacity = "1";
                    el.style.transform = "translateY(0)";
                    obs.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        obs.observe(el);

        return () => obs.disconnect();
    }, []);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600&display=swap');

                .footer-text {
                    font-family: 'Lato', sans-serif;
                }
                
                .footer-divider {
                    background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.2), transparent);
                }
            `}</style>

            <footer className="relative w-full py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-10 bg-[#040f1e] border-t border-white/8 overflow-hidden">

                {/* Subtle background elements */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#040f1e] via-transparent to-[#040f1e]/80 pointer-events-none" />

                <div className="relative max-w-6xl mx-auto">
                    <div
                        ref={ref}
                        className="flex flex-col items-center justify-center text-center gap-6"
                    >
                        <p className="footer-text text-white/70 text-sm md:text-base tracking-wide">
                            © 2026 FlowFix Plumbing. All rights reserved.
                        </p>
                        <div className="footer-divider w-12 h-px" />
                    </div>
                </div>

            </footer>
        </>
    );
}