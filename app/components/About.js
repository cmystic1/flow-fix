"use client";
import { useEffect, useRef, useState } from "react";

export default function About() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setVisible(entry.isIntersecting);
            },
            {
                threshold: 0.25,
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;600&display=swap');

                .about-title { 
                    font-family: 'Playfair Display', Georgia, serif; 
                    letter-spacing: -1px;
                }

                .about-text { 
                    font-family: 'Lato', sans-serif;
                }

                .about-accent {
                    width: 4px;
                    height: 40px;
                    background: linear-gradient(180deg, #0891b2 0%, #38bdf8 100%);
                    border-radius: 2px;
                }
                .reveal {
                    opacity: 0;
                    transform: translateY(40px) scale(0.98);
                    filter: blur(6px);
                    transition: all 1s cubic-bezier(0.22,1,0.36,1);
                    will-change: transform, opacity, filter;
                }

                .reveal.in-view {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                    filter: blur(0);
                }
                .delay-1 { transition-delay: 0.1s; }
                .delay-2 { transition-delay: 0.25s; }
                .delay-3 { transition-delay: 0.4s; }
            `}</style>

            <section
                id="about"
                ref={sectionRef}
                className="relative w-full py-20 md:py-32 lg:py-40 px-4 sm:px-6 md:px-8 lg:px-10 bg-[#040f1e] overflow-hidden flex items-center justify-center"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-[#040f1e] via-[#071e3d]/40 to-[#0c2a50]/20 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0e4a8c]/10 via-transparent to-transparent pointer-events-none" />

                <div className="relative max-w-5xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-4 md:gap-6 mb-10 md:mb-14">
                        <div className={`about-accent reveal ${visible ? "in-view" : ""} delay-1`} />

                        <h2
                            className={`about-title text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.2] tracking-tight reveal ${visible ? "in-view" : ""
                                } delay-2`}
                        >
                            About FlowFix
                        </h2>
                    </div>

                    <p
                        className={`about-text text-white/75 text-base sm:text-lg md:text-xl leading-relaxed md:leading-loose max-w-3xl mx-auto reveal ${visible ? "in-view" : ""
                            } delay-3`}
                    >
                        Founded in 2010, FlowFix Plumbing is a family-owned business based in Austin, TX. Our team of licensed plumbers is committed to honest pricing, quality workmanship, and customer satisfaction. We handle residential and commercial jobs of all sizes.
                    </p>
                </div>
            </section>
        </>
    );
}