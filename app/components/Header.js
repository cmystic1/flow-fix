"use client";
import { useState, useEffect } from "react";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [menuOpen]);

    const links = ["Services", "About", "Reviews", "Contact"];

    return (
        <>
            <style>{`
                @keyframes wave {
                    0% { transform: translateX(0) translateY(0) rotate(0deg); }
                    25% { transform: translateX(-4px) translateY(2px) rotate(0.5deg); }
                    50% { transform: translateX(0) translateY(4px) rotate(0deg); }
                    75% { transform: translateX(4px) translateY(2px) rotate(-0.5deg); }
                    100% { transform: translateX(0) translateY(0) rotate(0deg); }
                }
                @keyframes wave2 {
                    0% { transform: translateX(0) translateY(0); opacity: 0.5; }
                    33% { transform: translateX(5px) translateY(-3px); opacity: 0.7; }
                    66% { transform: translateX(-5px) translateY(3px); opacity: 0.4; }
                    100% { transform: translateX(0) translateY(0); opacity: 0.5; }
                }
                @keyframes ripple {
                    0% { transform: scale(0.95); opacity: 0.7; }
                    50% { transform: scale(1.02); opacity: 1; }
                    100% { transform: scale(0.95); opacity: 0.7; }
                }
                @keyframes drawerWave {
                    0%   { transform: translateX(0%) scaleY(1); }
                    25%  { transform: translateX(-3%) scaleY(1.04); }
                    50%  { transform: translateX(0%) scaleY(0.97); }
                    75%  { transform: translateX(3%) scaleY(1.04); }
                    100% { transform: translateX(0%) scaleY(1); }
                }
                @keyframes drawerWave2 {
                    0%   { transform: translateX(0%) scaleY(1); opacity: 0.4; }
                    40%  { transform: translateX(4%) scaleY(1.06); opacity: 0.6; }
                    80%  { transform: translateX(-4%) scaleY(0.95); opacity: 0.3; }
                    100% { transform: translateX(0%) scaleY(1); opacity: 0.4; }
                }
                @keyframes bubbleFloat {
                    0%   { transform: translateY(0px) scale(1); opacity: 0.15; }
                    50%  { transform: translateY(-18px) scale(1.1); opacity: 0.3; }
                    100% { transform: translateY(0px) scale(1); opacity: 0.15; }
                }
                @keyframes shimmer {
                    0%   { background-position: -200% center; }
                    100% { background-position: 200% center; }
                }
                @keyframes slideInDown {
                    from { transform: translateY(-100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }

                .logo-water-bg {
                    position: relative;
                    overflow: hidden;
                    border-radius: 12px;
                    transition: transform 0.3s ease, filter 0.3s ease;
                }
                .logo-water-bg:hover {
                    filter: brightness(1.1);
                }
                .logo-water-bg::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(135deg, #0e4a8c 0%, #1a6fb5 35%, #0891b2 65%, #0e7490 100%);
                    z-index: 0;
                }
                .logo-water-bg::after {
                    content: '';
                    position: absolute;
                    bottom: -10px;
                    left: -20%;
                    width: 140%;
                    height: 60%;
                    background: rgba(56, 189, 248, 0.25);
                    border-radius: 50% 50% 0 0 / 30% 30% 0 0;
                    animation: wave 4s ease-in-out infinite;
                    z-index: 1;
                }
                .logo-water-layer2 {
                    position: absolute;
                    bottom: -8px;
                    left: -10%;
                    width: 120%;
                    height: 45%;
                    background: rgba(14, 116, 144, 0.35);
                    border-radius: 40% 60% 0 0 / 25% 25% 0 0;
                    animation: wave2 5.5s ease-in-out infinite;
                    z-index: 2;
                }
                .logo-water-layer3 {
                    position: absolute;
                    bottom: -5px;
                    left: -5%;
                    width: 110%;
                    height: 30%;
                    background: rgba(186, 230, 253, 0.15);
                    border-radius: 60% 40% 0 0 / 20% 20% 0 0;
                    animation: wave 3s ease-in-out infinite reverse;
                    z-index: 3;
                }
                .logo-img {
                    position: relative;
                    z-index: 4;
                    animation: ripple 6s ease-in-out infinite;
                }
                .menu-btn-bg {
                    background: linear-gradient(135deg, rgba(14, 74, 140, 0.8) 0%, rgba(26, 111, 181, 0.8) 100%);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(56, 189, 248, 0.4);
                    transition: all 0.3s cubic-bezier(0.22,1,0.36,1);
                }
                .menu-btn-bg:hover {
                    background: linear-gradient(135deg, rgba(14, 74, 140, 0.95) 0%, rgba(26, 111, 181, 0.95) 100%);
                    border-color: rgba(56, 189, 248, 0.7);
                    box-shadow: 0 8px 24px rgba(8,145,178,0.25);
                }

                .drawer-ocean {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    pointer-events: none;
                    z-index: 0;
                }
                .drawer-ocean::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(180deg, #071e3d 0%, #0c2a50 30%, #0d3562 55%, #0a4a7c 75%, #0e6090 100%);
                }
                .drawer-wave-1 {
                    position: absolute;
                    bottom: 0;
                    left: -30%;
                    width: 160%;
                    height: 35%;
                    background: rgba(8, 145, 178, 0.18);
                    border-radius: 45% 55% 0 0 / 20% 20% 0 0;
                    animation: drawerWave 7s ease-in-out infinite;
                }
                .drawer-wave-2 {
                    position: absolute;
                    bottom: 0;
                    left: -20%;
                    width: 140%;
                    height: 25%;
                    background: rgba(14, 116, 144, 0.22);
                    border-radius: 55% 45% 0 0 / 15% 15% 0 0;
                    animation: drawerWave2 9s ease-in-out infinite;
                }
                .drawer-wave-3 {
                    position: absolute;
                    bottom: 0;
                    left: -10%;
                    width: 120%;
                    height: 18%;
                    background: rgba(56, 189, 248, 0.12);
                    border-radius: 60% 40% 0 0 / 12% 12% 0 0;
                    animation: drawerWave 5s ease-in-out infinite reverse;
                }
                .drawer-wave-4 {
                    position: absolute;
                    bottom: 0;
                    left: 0%;
                    width: 100%;
                    height: 10%;
                    background: rgba(186, 230, 253, 0.08);
                    border-radius: 50% 50% 0 0 / 10% 10% 0 0;
                    animation: drawerWave2 6s ease-in-out infinite reverse;
                }
                .drawer-shimmer {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.6) 40%, rgba(186,230,253,0.9) 50%, rgba(56,189,248,0.6) 60%, transparent 100%);
                    background-size: 200% auto;
                    animation: shimmer 3s linear infinite;
                }
                .bubble {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(186, 230, 253, 0.2);
                    border: 1px solid rgba(186, 230, 253, 0.3);
                    animation: bubbleFloat ease-in-out infinite;
                }
                .drawer-content {
                    position: relative;
                    z-index: 10;
                }
                
                nav a {
                    animation: slideInDown 0.5s ease-out backwards;
                }
                nav a:nth-child(1) { animation-delay: 100ms; }
                nav a:nth-child(2) { animation-delay: 150ms; }
                nav a:nth-child(3) { animation-delay: 200ms; }
                nav a:nth-child(4) { animation-delay: 250ms; }
            `}</style>

            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                ? "bg-black/40 backdrop-blur-md py-3 shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
                : "bg-gradient-to-b from-black/30 to-transparent py-5"
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                    <a href="#" className="logo-water-bg p-2 flex items-center gap-3 group flex-shrink-0">
                        <div className="logo-water-layer2" />
                        <div className="logo-water-layer3" />
                        <img
                            src="/logo.png"
                            alt="FlowFix Logo"
                            className="logo-img h-8 sm:h-10 w-24 sm:w-28 object-contain transition-opacity duration-200 group-hover:opacity-90"
                        />
                    </a>

                    <button
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open menu"
                        className={`menu-btn-bg flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-sm transition-all duration-200 ${menuOpen ? "invisible" : "visible"}`}
                    >
                        <span className="text-white text-xs font-bold tracking-[0.2em] uppercase hidden sm:inline">Menu</span>
                        <div className="flex flex-col justify-center items-center gap-[4px]">
                            <span className="block h-[2px] w-4 bg-white rounded" />
                            <span className="block h-[2px] w-4 bg-white rounded" />
                            <span className="block h-[2px] w-4 bg-white rounded" />
                        </div>
                    </button>
                </div>
            </header>

            {menuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-all duration-300"
                    onClick={() => setMenuOpen(false)}
                    style={{ pointerEvents: "auto" }}
                />
            )}

            <div className={`fixed top-0 right-0 h-full w-full sm:w-[50%] md:w-[45%] lg:w-[40%] z-50 flex flex-col justify-between transition-transform duration-500 ease-in-out overflow-hidden ${menuOpen ? "translate-x-0" : "translate-x-full"
                }`}>
                <div className="drawer-ocean">
                    <div className="drawer-shimmer" />
                    <div className="drawer-wave-1" />
                    <div className="drawer-wave-2" />
                    <div className="drawer-wave-3" />
                    <div className="drawer-wave-4" />

                    <div className="bubble" style={{ width: 12, height: 12, left: '15%', bottom: '38%', animationDuration: '4s', animationDelay: '0s' }} />
                    <div className="bubble" style={{ width: 7, height: 7, left: '35%', bottom: '55%', animationDuration: '5.5s', animationDelay: '1s' }} />
                    <div className="bubble" style={{ width: 10, height: 10, left: '60%', bottom: '42%', animationDuration: '3.8s', animationDelay: '0.5s' }} />
                    <div className="bubble" style={{ width: 5, height: 5, left: '75%', bottom: '62%', animationDuration: '6s', animationDelay: '2s' }} />
                    <div className="bubble" style={{ width: 8, height: 8, left: '85%', bottom: '30%', animationDuration: '4.5s', animationDelay: '0.8s' }} />
                    <div className="bubble" style={{ width: 6, height: 6, left: '50%', bottom: '70%', animationDuration: '7s', animationDelay: '1.5s' }} />
                    <div className="bubble" style={{ width: 14, height: 14, left: '25%', bottom: '20%', animationDuration: '5s', animationDelay: '0.3s' }} />
                </div>

                <div className="drawer-content flex justify-end px-6 sm:px-8 pt-6">
                    <button
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close menu"
                        className="text-white/70 text-lg leading-none w-8 h-8 flex items-center justify-center hover:text-sky-300 hover:scale-110 transition-all duration-200"
                    >
                        ✕
                    </button>
                </div>

                <nav className="drawer-content flex flex-col px-6 sm:px-10 md:px-12 gap-1 flex-1 justify-center">
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-white/90 text-2xl sm:text-3xl md:text-4xl font-light tracking-wide py-3 border-b border-white/10 hover:text-sky-300 hover:pl-2 transition-all duration-200"
                            style={{ textShadow: '0 0 20px rgba(56,189,248,0.3)' }}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link}
                        </a>
                    ))}
                </nav>

                <div className="drawer-content px-6 sm:px-10 md:px-12 py-8 sm:py-10 border-t border-white/10 flex flex-col gap-2" style={{ backdropFilter: 'blur(4px)', background: 'rgba(7,30,61,0.4)' }}>
                    <p className="text-white/60 text-xs sm:text-sm">Phone: (512) 555-0199</p>
                    <p className="text-white/60 text-xs sm:text-sm">Email: info@flowfixplumbing.com</p>
                    <p className="text-white/60 text-xs sm:text-sm">Address: 742 Pipe Lane, Austin, TX 78701</p>
                    <p className="text-white/60 text-xs sm:text-sm">Hours: Mon–Sat 7AM–7PM | Emergency: 24/7</p>
                    <a
                        href="#contact"
                        className="mt-3 text-sky-400 text-xs sm:text-sm font-semibold tracking-widest uppercase hover:text-sky-300 hover:gap-2 transition-all duration-200 inline-flex items-center gap-1"
                        onClick={() => setMenuOpen(false)}
                    >
                        Get in Touch →
                    </a>
                </div>
            </div>
        </>
    );
}