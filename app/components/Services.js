"use client";
import { useEffect, useRef, useState, useCallback } from "react";

const SERVICES = [
    {
        id: 1,
        image: "/images/services/leak-repair.jpg",
        tag: "01",
        label: "Leak Repair",
        title: "Leak Repair",
        description: "Fast detection and repair of leaks in pipes, faucets, and fixtures."
    },
    {
        id: 2,
        image: "/images/services/bathroom.jpg",
        tag: "02",
        label: "Bathroom Plumbing",
        title: "Bathroom Plumbing",
        description: "Installation and repair of showers, bathtubs, toilets, and sinks."
    },
    {
        id: 3,
        image: "/images/services/water-heater.jpg",
        tag: "03",
        label: "Water Heater",
        title: "Water Heater",
        description: "Repair, maintenance, and replacement of all water heater types."
    },
    {
        id: 4,
        image: "/images/services/pipe-replacement.jpg",
        tag: "04",
        label: "Pipe Replacement",
        title: "Pipe Replacement",
        description: "Full and partial pipe replacement for aging or damaged systems."
    },
    {
        id: 5,
        image: "/images/services/drain-cleaning.jpg",
        tag: "05",
        label: "Drain Cleaning",
        title: "Drain Cleaning",
        description: "Professional unclogging and cleaning for all drain types."
    },
    {
        id: 6,
        image: "/images/services/emergency.jpg",
        tag: "06",
        label: "Emergency Service",
        title: "Emergency Service",
        description: "24/7 emergency plumbing available for urgent situations."
    },
];

export default function Services() {
    const wrapperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [exit, setExit] = useState(false);

    const updateActiveIndex = useCallback((nextIndex) => {
        setActiveIndex(nextIndex);
    }, []);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        const onScroll = () => {
            const rect = wrapper.getBoundingClientRect();
            const totalScroll = wrapper.offsetHeight - window.innerHeight;

            const scrolled = Math.max(0, -rect.top);
            const progress = totalScroll > 0 ? scrolled / totalScroll : 0;

            const index = Math.min(
                Math.floor(progress * SERVICES.length),
                SERVICES.length - 1
            );

            setActiveIndex(index);
            setExit(progress >= 0.92);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const current = SERVICES[activeIndex];

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;600&display=swap');

                .img-layer {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                    transition: opacity 0.6s cubic-bezier(0.22,1,0.36,1), 
                                transform 0.6s cubic-bezier(0.22,1,0.36,1),
                                filter 0.6s ease;
                }

                .svc-text {
                    transition: opacity 0.5s cubic-bezier(0.22,1,0.36,1), 
                                transform 0.5s cubic-bezier(0.22,1,0.36,1);
                }

                .dot {
                    height: 6px;
                    border-radius: 9999px;
                    background: rgba(255,255,255,0.2);
                    transition: width 0.5s cubic-bezier(0.22,1,0.36,1),
                                background 0.4s ease,
                                box-shadow 0.4s ease;
                    width: 6px;
                }
                .dot.active { 
                    width: 28px; 
                    background: #38bdf8;
                    box-shadow: 0 0 12px rgba(56, 189, 248, 0.6);
                }

                @keyframes ghostIn {
                    from { opacity: 0; transform: translateY(12px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .ghost-num { animation: ghostIn 0.6s cubic-bezier(0.22,1,0.36,1) 0.2s both; }

                .grain::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
                    background-size: 200px 200px;
                    mix-blend-mode: overlay;
                    pointer-events: none;
                }

                @keyframes nudge {
                    0%, 100% { transform: translateY(0);   opacity: 0.5; }
                    50%      { transform: translateY(6px); opacity: 0.8; }
                }
                .scroll-hint { animation: nudge 2s ease-in-out infinite; }
                
                @media (max-width: 768px) {
                    .services-container {
                        flex-direction: column;
                    }
                    .services-image {
                        width: 100% !important;
                        height: 50vh !important;
                    }
                    .services-text {
                        width: 100% !important;
                        padding: 3rem 1.5rem;
                    }
                }
            `}</style>

            <section
                id="services"
                ref={wrapperRef}
                style={{ height: `${SERVICES.length * 100}vh` }}
                className="relative bg-[#040f1e]"
            >
                <div className={`sticky top-0 w-full h-screen overflow-hidden flex services-container transition-all duration-700
                    ${exit ? "opacity-0 translate-y-[-40px]" : "opacity-100"}`}>
                    <div className="grain relative w-[60%] h-full flex-shrink-0 services-image">
                        {SERVICES.map((service, i) => (
                            <img
                                key={i}
                                src={service.image}
                                alt={service.title}
                                className="img-layer"
                                style={{
                                    zIndex: i,
                                    opacity: i <= activeIndex ? 1 : 0,
                                    transform: `translateX(${i * 6}px) translateY(${i * 3}px) scale(${1 + i * 0.01})`,
                                    filter: i === activeIndex ? 'brightness(1)' : 'brightness(0.8)',
                                }}
                            />
                        ))}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#040f1e]/15 to-[#040f1e] pointer-events-none" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#040f1e]/80 via-transparent to-[#040f1e]/10 pointer-events-none" />
                        <div className="absolute top-6 md:top-10 left-6 md:left-10">
                            <span
                                className="text-[8px] md:text-[9px] tracking-[0.4em] uppercase text-white/20"
                                style={{ fontFamily: "'Lato', sans-serif" }}
                            >
                                FlowFix
                            </span>
                        </div>
                    </div>
                    <div className="relative flex flex-col justify-center px-6 md:px-10 lg:px-12 xl:px-16 w-[40%] h-full bg-[#040f1e] services-text">
                        <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-sky-500/30 to-transparent" />
                        <p
                            className="mb-8 md:mb-10 text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-sky-500/50"
                            style={{ fontFamily: "'Lato', sans-serif" }}
                        >
                            Our Services
                        </p>
                        <div className="svc-text">
                            <span
                                className="block mb-4 text-[10px] md:text-[11px] tracking-[0.24em] uppercase text-sky-400/70 font-medium"
                                style={{ fontFamily: "'Lato', sans-serif" }}
                            >
                                {current.tag} - {current.label}
                            </span>
                            <div className="w-6 md:w-7 h-[2px] bg-gradient-to-r from-sky-500 to-sky-400 rounded-full mb-5 md:mb-6" />
                            <h2
                                className="text-white text-2xl md:text-3xl lg:text-[2.5rem] xl:text-[2.8rem] font-black leading-[1.15] mb-5 md:mb-6 tracking-tight"
                                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                            >
                                {current.title}
                            </h2>

                            <p
                                className="text-white/50 text-sm md:text-base leading-relaxed mb-8 md:mb-10 max-w-xs md:max-w-sm"
                                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}
                            >
                                {current.description}
                            </p>

                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 md:gap-3 text-sky-400 text-[10px] md:text-[11px] tracking-[0.2em] uppercase font-semibold group w-fit hover:text-sky-300 transition-colors duration-300"
                                style={{ fontFamily: "'Lato', sans-serif" }}
                            >
                                <span>Learn more</span>
                                <span className="block w-6 md:w-8 h-px bg-sky-400 transition-all duration-300 group-hover:w-12 md:group-hover:w-16" />
                            </a>
                        </div>
                        <div
                            className="absolute bottom-8 md:bottom-10 right-6 md:right-10 flex flex-col items-center gap-2 transition-all duration-500 pointer-events-none"
                            style={{ opacity: activeIndex === 0 ? 1 : 0, visibility: activeIndex === 0 ? 'visible' : 'hidden' }}
                        >
                            <span
                                className="scroll-hint text-[8px] md:text-[9px] tracking-[0.3em] uppercase text-white/40"
                                style={{ fontFamily: "'Lato', sans-serif" }}
                            >
                                Scroll
                            </span>
                            <div className="w-px h-6 md:h-8 bg-gradient-to-b from-white/30 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
