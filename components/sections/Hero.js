"use client";

import { siteConfig, socials } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

function TerminalCard() {
    return (
        <div className="rounded-3xl border border-white/10 bg-[#0f1117] overflow-hidden shadow-2xl w-full max-w-sm">
            <div className="flex gap-2 p-4 border-b border-white/10 bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            <div className="p-5 md:p-6 font-mono text-sm space-y-4">
                <div>
                    <p className="text-[#2a9d8f]">$ whoami</p>
                    <p className="text-[#f0f0f0] mt-1">Full Stack Developer</p>
                </div>

                <div>
                    <p className="text-[#2a9d8f]">$ stack</p>
                    <p className="text-[#8b9ab0] mt-1">
                        Next.js • Node.js • MongoDB • Tailwind
                    </p>
                </div>

                <div>
                    <p className="text-[#2a9d8f]">$ currently_building</p>
                    <p className="text-[#8b9ab0] mt-1">Shiplog</p>
                </div>

                <div>
                    <p className="text-[#2a9d8f]">$ status</p>
                    <p className="text-[#8b9ab0] mt-1">
                        Shipping products & building communities.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-[calc(100vh-56px)] flex items-center overflow-hidden scroll-mt-14 py-12"
        >
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px]" />
                <div className="absolute top-10 left-0 w-64 h-64 bg-[#2a9d8f]/10 blur-3xl rounded-full" />
                <div className="absolute bottom-10 right-0 w-64 h-64 bg-[#e76f51]/10 blur-3xl rounded-full" />
            </div>

            <div className="relative w-full">
                <FadeIn delay={0}>
                    <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
                        {/* Left Content */}
                        <div className="order-1">
                            {/* Eyebrow */}
                            <p className="text-xs font-mono tracking-[0.3em] uppercase text-[#2a9d8f] mb-4 md:mb-6">
                                Full-Stack Developer
                            </p>

                            {/* Name */}
                            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight leading-[0.9] text-[#f0f0f0]">
                                {siteConfig.name}
                            </h1>

                            {/* Positioning */}
                            <p className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-[#8b9ab0] max-w-xl lg:max-w-2xl leading-relaxed">
                                {siteConfig.positioning}
                            </p>

                            {/* CTA */}
                            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-8 md:mt-10">
                                <a
                                    href="#projects"
                                    className="px-6 py-3 rounded-xl text-white font-medium transition-all duration-200 hover:-translate-y-1 shadow-lg shadow-[#e76f51]/20 text-center"
                                    style={{
                                        backgroundColor: "#e76f51",
                                    }}
                                >
                                    View Projects
                                </a>

                                <a
                                    href={socials.shiplog}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-[#f0f0f0] hover:bg-white/[0.06] transition-all duration-200 hover:-translate-y-1 text-center"
                                >
                                    Developer Profile
                                </a>
                            </div>

                            <div className="flex items-center gap-3 mt-6 md:mt-8">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-sm text-[#8b9ab0]">
                                    Available for freelance & collaborations
                                </span>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-2 md:gap-4 mt-10 md:mt-14">
                                {siteConfig.stats.map((stat, index) => (
                                    <div
                                        key={index}
                                        className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-3 md:p-5 transition-all duration-200 hover:border-[#2a9d8f]/40 hover:bg-white/[0.04]"
                                    >
                                        <p className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-[#f0f0f0]">
                                            {stat.value}
                                        </p>

                                        <p className="text-xs uppercase tracking-wider text-[#8b9ab0] mt-1 font-mono">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="order-2 flex justify-center lg:justify-end">
                            <div className="w-full max-w-sm animate-[float_6s_ease-in-out_infinite]">
                                <TerminalCard />
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
