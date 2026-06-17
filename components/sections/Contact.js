import { siteConfig, socials } from "@/lib/data";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Contact() {
    return (
        <section id="contact" className="py-12 pb-20 scroll-mt-14">
            <FadeIn delay={0}>
                <p className="text-xs font-mono tracking-widest uppercase text-[#e9c46a] mb-2">
                    Contact
                </p>
                <h2 className="font-display text-3xl font-bold text-[#f0f0f0] mb-3">
                    Let&apos;s Work Together
                </h2>
                <p className="text-base text-[#8b9ab0] max-w-lg mb-8 leading-relaxed">
                    {siteConfig.contactText}
                </p>
                <a
                    href={"mailto:" + siteConfig.email}
                    className="inline-flex items-center gap-2 bg-[#e76f51] text-white text-base font-medium px-8 py-4 rounded-md hover:bg-[#d4604a] transition-colors duration-150 mb-8 group"
                >
                    Send me an email <span className="transition-transform duration-150 group-hover:translate-x-1 inline-flex"><ArrowRight size={16} /></span>
                </a>
                <div className="flex gap-6">
                    <a
                        href={socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 inline-flex items-center gap-1"
                    >
                        GitHub <ExternalLink size={14} />
                    </a>
                    <a
                        href={socials.shiplog}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 inline-flex items-center gap-1"
                    >
                        Shiplog <ExternalLink size={14} />
                    </a>
                </div>
            </FadeIn>
        </section>
    );
}
