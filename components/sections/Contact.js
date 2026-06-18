import { siteConfig, socials } from "@/lib/data";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Contact() {
    return (
        <section id="contact" className="py-16 md:py-24 pb-24 scroll-mt-14">
            <div className="max-w-5xl mx-auto px-6">
                <FadeIn delay={0}>
                    <div className="max-w-3xl">
                        <p className="text-xs font-mono tracking-[0.3em] uppercase text-[#e9c46a] mb-3">
                            Contact
                        </p>
                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#f0f0f0] mb-4">
                            Let&apos;s Work Together
                        </h2>
                        <p className="text-base md:text-lg text-[#8b9ab0] leading-relaxed mb-10">
                            {siteConfig.contactText}
                        </p>

                        <a
                            href={`mailto:${siteConfig.email}`}
                            className="inline-flex items-center gap-3 px-8 py-5 rounded-xl bg-[#e76f51] text-white text-base font-medium hover:bg-[#d4604a] transition-all duration-200 hover:-translate-y-1 shadow-lg shadow-[#e76f51]/20 group"
                        >
                            Send me an email
                            <ArrowRight
                                size={18}
                                className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </a>

                        <div className="flex flex-wrap gap-8 mt-10">
                            <a
                                href={socials.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 inline-flex items-center gap-2 hover:-translate-y-0.5 transition-transform duration-150"
                            >
                                GitHub
                                <ExternalLink size={16} />
                            </a>
                            <a
                                href={socials.shiplog}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 inline-flex items-center gap-2 hover:-translate-y-0.5 transition-transform duration-150"
                            >
                                Shiplog
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
