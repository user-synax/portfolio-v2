"use client";

import { siteConfig, socials } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Hero() {
    return (
        <section
            id="hero"
            className="py-12 md:py-20 min-h-[calc(100vh-56px)] flex flex-col justify-center scroll-mt-14"
        >
            <FadeIn delay={0}>
                <div className="flex flex-col">
                    {/* Eyebrow label */}
                    <p className="text-xs font-mono tracking-widest uppercase text-[#2a9d8f] mb-4">
                        Full-Stack Developer
                    </p>
                    {/* Name */}
                    <h1 className="font-display text-6xl md:text-8xl font-bold text-[#f0f0f0] leading-none mb-4">
                        {siteConfig.name}
                    </h1>
                    {/* Positioning */}
                    <p className="text-lg md:text-xl text-[#8b9ab0] max-w-2xl font-normal leading-relaxed mb-8">
                        {siteConfig.positioning}
                    </p>
                    {/* CTA Row */}
                    <div className="flex flex-wrap gap-3 mb-12">
                        <a
                            href="#projects"
                            className="text-sm font-medium px-6 py-3 rounded-md text-white transition-colors duration-150"
                            style={{
                                backgroundColor: "#e76f51",
                            }}
                            onMouseOver={(e) =>
                                (e.target.style.backgroundColor = "#d4604a")
                            }
                            onMouseOut={(e) =>
                                (e.target.style.backgroundColor = "#e76f51")
                            }
                        >
                            View Projects
                        </a>
                        <a
                            href={socials.shiplog}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm px-6 py-3 rounded-md transition-all duration-150"
                            style={{
                                border: "1px solid rgba(38,70,83,0.8)",
                                color: "#8b9ab0",
                            }}
                            onMouseOver={(e) => {
                                e.target.style.borderColor = "#2a9d8f";
                                e.target.style.color = "#f0f0f0";
                            }}
                            onMouseOut={(e) => {
                                e.target.style.borderColor =
                                    "rgba(38,70,83,0.8)";
                                e.target.style.color = "#8b9ab0";
                            }}
                        >
                            View Shiplog
                        </a>
                    </div>
                    {/* Stats row */}
                    <div
                        className="flex gap-10 pt-4 border-t"
                        style={{ borderColor: "rgba(38,70,83,0.4)" }}
                    >
                        {siteConfig.stats.map((stat, index) => (
                            <div key={index} className="group cursor-default">
                                <p className="font-display text-2xl font-bold text-[#f0f0f0] group-hover:text-[#2a9d8f] transition-colors duration-150">
                                    {stat.value}
                                </p>
                                <p className="text-xs text-[#8b9ab0] mt-1 uppercase tracking-wide font-mono">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}
