"use client";
import { useEffect, useRef } from "react";

export default function Contact() {
    const refs = useRef([]);

    const items = [
        { label: "Phone", value: "(512) 555-0199" },
        { label: "Email", value: "info@flowfixplumbing.com" },
        { label: "Address", value: "742 Pipe Lane, Austin, TX 78701" },
        { label: "Hours", value: "Mon–Sat 7AM–7PM | Emergency: 24/7" },
    ];

    useEffect(() => {
        const observers = [];

        refs.current.forEach((el, i) => {
            if (!el) return;
            el.style.opacity = "0";
            el.style.transform = "translateY(50px)";
            el.style.filter = "blur(6px)";
            el.style.transition = `
                opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 120}ms,
                transform 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 120}ms,
                filter 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 120}ms
            `;

            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        el.style.opacity = "1";
                        el.style.transform = "translateY(0)";
                        el.style.filter = "blur(0)";
                    } else {
                        el.style.opacity = "0";
                        el.style.transform = "translateY(50px)";
                        el.style.filter = "blur(6px)";
                    }
                },
                {
                    threshold: 0.2,
                    rootMargin: "0px 0px -10% 0px"
                }
            );

            obs.observe(el);
            observers.push(obs);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;600&display=swap');

                .contact-title { 
                    font-family: 'Playfair Display', Georgia, serif;
                    letter-spacing: -1px;
                }

                .contact-label,
                .contact-value { 
                    font-family: 'Lato', sans-serif; 
                }

                .contact-item {
                    border-left: 3px solid rgba(8, 145, 178, 0);
                    padding-left: 1rem;
                    transition: all 0.3s ease;
                }

                .contact-item:hover {
                    border-left-color: rgba(56, 189, 248, 0.8);
                    padding-left: 1.5rem;
                }
            `}</style>

            <section
                id="contact"
                className="relative w-full py-20 md:py-32 lg:py-40 px-4 sm:px-6 md:px-8 lg:px-10 bg-[#040f1e] overflow-hidden"
            >
                <div className="relative max-w-4xl mx-auto">
                    <h2
                        ref={(el) => (refs.current[0] = el)}
                        className="contact-title text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-12 md:mb-16 tracking-tight"
                    >
                        Get in Touch
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-8 md:gap-10">

                        {items.map((item, i) => (
                            <div
                                key={i}
                                ref={(el) => (refs.current[i + 1] = el)}
                                className="contact-item"
                            >
                                <p className="contact-label text-sky-400 text-[10px] md:text-[11px] tracking-[0.25em] uppercase mb-3 font-semibold">
                                    {item.label}
                                </p>

                                <p className="contact-value text-white/80 text-base md:text-lg leading-relaxed">
                                    {item.value}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
        </>
    );
}