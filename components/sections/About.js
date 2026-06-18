import { siteConfig } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export default function About() {
    const quickFacts = [
        { label: "Location", value: "Delhi, India" },
        { label: "Stack", value: "Next.js · MongoDB · Tailwind" },
        { label: "Open to", value: "Freelance & Full-time" },
        { label: "Building", value: "Shakt · Shiplog · CampusX" },
    ];

    return (
        <section id="about" className="py-16 md:py-24 scroll-mt-14">
            <div className="max-w-5xl mx-auto px-6">
                <FadeIn delay={0}>
                    <p className="text-xs font-mono tracking-[0.3em] uppercase text-[#e9c46a] mb-3">
                        About
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#f0f0f0] mb-8">
                        Self-taught. Solo. Ships real products.
                    </h2>
                </FadeIn>

                <div className="grid lg:grid-cols-[1fr_320px] gap-10 md:gap-16">
                    {/* Content */}
                    <FadeIn delay={100}>
                        <div>
                            <div className="border-l-2 border-[#2a9d8f]/20 pl-5 md:pl-6">
                                <p className="text-[#8b9ab0] text-base md:text-lg leading-relaxed md:leading-8">
                                    {siteConfig.aboutText}
                                </p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Facts */}
                    <FadeIn delay={200}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                            {quickFacts.map((fact, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-4 md:p-5 transition-all duration-200 hover:bg-white/[0.04] hover:border-[#2a9d8f]/40"
                                >
                                    <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] font-mono text-[#8b9ab0]">
                                        {fact.label}
                                    </p>
                                    <p className="mt-2 text-sm md:text-base font-medium text-[#f0f0f0] leading-relaxed">
                                        {fact.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}