"use client";
import { useEffect, useRef } from "react";

const FEEDBACKS = [
    {
        quote:
            "They fixed our burst pipe in under an hour. Incredible response time and very professional.",
        name: "Sarah M.",
    },
    {
        quote:
            "Fair pricing and great work. FlowFix installed our new water heater with no issues at all.",
        name: "James R.",
    },
    {
        quote:
            "I've used them three times now. Always on time, always clean up after themselves.",
        name: "Linda K.",
    },
    {
        quote:
            "Called them for an emergency on a Sunday night. They showed up within 30 minutes.",
        name: "David T.",
    },
];

export default function Feedback() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const handleScroll = () => {
            const section = sectionRef.current;
            const cards = cardsRef.current;

            if (!section) return;

            const rect = section.getBoundingClientRect();
            const progress = -rect.top / window.innerHeight;

            const activeIndex = Math.round(progress);

            cards.forEach((card, i) => {
                if (!card) return;

                const distance = i - activeIndex;
                if (distance === 0) {
                    card.style.transform = `translateY(0px) scale(1)`;
                    card.style.opacity = "1";
                    card.style.filter = "blur(0px)";
                    card.style.zIndex = 50;
                    return;
                }
                if (distance < 0) {
                    card.style.transform = `translateY(-140px) scale(0.92)`;
                    card.style.opacity = "0.25";
                    card.style.filter = "blur(2px)";
                    card.style.zIndex = 10;
                    return;
                }
                if (distance > 0) {
                    card.style.transform = `translateY(140px) scale(0.92)`;
                    card.style.opacity = "0.35";
                    card.style.filter = "blur(2px)";
                    card.style.zIndex = 20;
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;600&display=swap');

                .fb-title {
                    font-family: 'Playfair Display', Georgia, serif;
                    letter-spacing: -1px;
                }

                .fb-text, .fb-name {
                    font-family: 'Lato', sans-serif;
                }

                .stack-section {
                    height: 450vh;
                }

                .sticky-wrap {
                    position: sticky;
                    top: 0;
                    height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: visible;
                }

                .card {
                position: absolute;
                width: min(90%, 950px);
                padding: 3.5rem;
                border-radius: 22px;
                background: #092344;
                border: 1px solid rgba(56,189,248,0.25);
                border-top: none;
                border-bottom: none;
                backdrop-filter: blur(12px);
                transition: transform 0.6s cubic-bezier(0.22,1,0.36,1),
                opacity 0.6s ease,
                filter 0.6s ease;
                will-change: transform, opacity, filter;
                }

                .card:hover {
                    border-color: rgba(56,189,248,0.5);
                    transform: translateY(-6px) scale(1.02);
                }

                .quote {
                    font-size: 3rem;
                    color: rgba(56,189,248,0.5);
                    font-family: 'Playfair Display', serif;
                }

                .fb-text {
                    font-size: 1.25rem;
                    line-height: 1.8;
                }

                .fb-name {
                    font-size: 1rem;
                }
            `}</style>

            <section id="reviews" ref={sectionRef} className="stack-section bg-[#040f1e]">

                <div className="sticky-wrap">

                    <div className="text-center absolute top-20 w-full z-50">
                        <h2 className="fb-title text-white text-4xl md:text-6xl font-black">
                            What Our Customers Say
                        </h2>
                    </div>
                    {FEEDBACKS.map((item, i) => (
                        <div
                            key={i}
                            ref={(el) => (cardsRef.current[i] = el)}
                            className="card"
                        >
                            <span className="quote">"</span>

                            <p className="fb-text text-white/85 mt-4 mb-8">
                                {item.quote}
                            </p>

                            <p className="fb-name text-sky-400 font-semibold">
                                — {item.name}
                            </p>
                        </div>
                    ))}

                </div>
            </section>
        </>
    );
}