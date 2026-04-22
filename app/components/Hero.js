"use client";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
    const titleRef = useRef(null);
    const subRef = useRef(null);
    const ctaRef = useRef(null);
    const images = [
        "/images/carousel/hero.jpg",
        "/images/carousel/hero1.jpg",
        "/images/carousel/hero2.jpeg",
        "/images/carousel/hero3.webp",
    ];

    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const observers = [];
        const items = [
            { ref: titleRef, delay: 100 },
            { ref: subRef, delay: 250 },
            { ref: ctaRef, delay: 400 },
        ];

        items.forEach(({ ref, delay }) => {
            if (!ref.current) return;
            ref.current.style.opacity = "0";
            ref.current.style.transform = "translateY(30px)";
            ref.current.style.transition = `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}ms`;

            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        ref.current.style.opacity = "1";
                        ref.current.style.transform = "translateY(0)";
                        obs.disconnect();
                    }
                },
                { threshold: 0.2 }
            );
            obs.observe(ref.current);
            observers.push(obs);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;600&display=swap');

                .hero-title { font-family: 'Playfair Display', Georgia, serif; letter-spacing: -1px; }
                .hero-sub { font-family: 'Lato', sans-serif; }

                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-8px); }
                }
                
                .cta-primary {
                    background: #1a6fb5 ;
                    position: relative;
                    overflow: hidden;
                }
                .cta-primary:hover{
                    background: #0f5e9e;
                }
            `}</style>

            <section className="relative w-full min-h-screen h-screen flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0 w-full h-full">
                    {images.map((img, index) => (
                        <img
                            key={img}
                            src={img}
                            alt="Hero background"
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100" : "opacity-0"
                                }`}
                            style={{
                                transform: index === current ? "scale(1.05)" : "scale(1)",
                                transition: "opacity 1s ease-in-out, transform 2s ease-in-out",
                            }}
                        />
                    ))}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#040f1e]/98 via-[#071e3d]/70 to-[#0c2a50]/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#040f1e]/60 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#0e4a8c]/10 to-transparent" />

                <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 md:px-10 max-w-4xl w-full mx-auto">

                    <h1
                        ref={titleRef}
                        className="hero-title text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 md:mb-8 tracking-tight"
                    >
                        Reliable Plumbing<br className="hidden sm:block" />
                        <span className="text-sky-300 bg-gradient-to-r from-sky-300 to-sky-400 bg-clip-text text-transparent">
                            Services
                        </span>{" "}
                        You Can Trust
                    </h1>

                    <p
                        ref={subRef}
                        className="hero-sub text-white/75 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-8 md:mb-12"
                    >
                        From leaky faucets to full pipe replacements, FlowFix has been serving
                        homeowners and businesses for over 15 years with expert solutions.
                    </p>

                    <div
                        ref={ctaRef}
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                    >
                        <a
                            href="#contact"
                            className="cta-primary inline-flex items-center justify-center text-sm sm:text-base font-semibold tracking-wide px-8 sm:px-10 py-3 sm:py-4 rounded-lg text-white"
                        >
                            Get a Free Quote
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}