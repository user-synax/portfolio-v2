import { siteConfig } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export default function About() {
    const quickFacts = [
        { label: "Location", value: "Delhi, India" },
        { label: "Stack", value: "Next.js · MongoDB · Tailwind" },
        { label: "Open to", value: "Freelance & Full-time" },
        { label: "Currently", value: "Shakt · Shiplog · CampusX" },
    ];

    return (
        <section id="about" className="py-12 scroll-mt-14">
            {/* Section label */}
            <FadeIn delay={0}>
                <p className="text-xs font-mono tracking-widest uppercase text-[#e9c46a] mb-2">
                    About
                </p>
                {/* Heading */}
                <h2 className="font-display text-3xl font-bold text-[#f0f0f0] mb-6">
                    Self-taught. Solo. Ships real products.
                </h2>
            </FadeIn>
            {/* Content grid */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-8">
                {/* Left - body text */}
                <FadeIn delay={0}>
                    <div className="text-[#8b9ab0] text-base leading-relaxed">
                        {siteConfig.aboutText}
                    </div>
                </FadeIn>
                {/* Right - quick facts card */}
                <FadeIn delay={100}>
                    <div
                        className="border rounded-lg p-5"
                        style={{
                            backgroundColor: "rgba(38,70,83,0.3)",
                            borderColor: "rgba(38,70,83,0.6)",
                        }}
                    >
                        {quickFacts.map((fact, index) => (
                            <div
                                key={index}
                                className="flex justify-between items-center py-3 border-b last:border-0 hover:bg-[#264653]/20 transition-colors duration-150 px-2 -mx-2 rounded-sm"
                                style={{
                                    borderColor: "rgba(38,70,83,0.4)",
                                }}
                            >
                                <span className="text-xs text-[#8b9ab0] uppercase tracking-wide font-mono">
                                    {fact.label}
                                </span>
                                <span className="text-sm text-[#f0f0f0] font-medium">
                                    {fact.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
