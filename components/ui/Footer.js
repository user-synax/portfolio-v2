import { socials } from "@/lib/data";
import { ExternalLink } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-white/10">
            <div className="max-w-5xl mx-auto px-6 py-8 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-xs text-[#8b9ab0] font-mono">
                    © {new Date().getFullYear()} Ayush. Built solo.
                </p>
                <div className="flex items-center gap-6">
                    <a
                        href={socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-all duration-150 inline-flex items-center gap-1.5 text-sm hover:-translate-y-0.5 transition-transform duration-150"
                    >
                        GitHub
                        <ExternalLink
                            size={14}
                            className="transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                    </a>
                    <a
                        href={socials.shiplog}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-all duration-150 inline-flex items-center gap-1.5 text-sm hover:-translate-y-0.5 transition-transform duration-150 group"
                    >
                        Shiplog
                        <ExternalLink
                            size={14}
                            className="transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                    </a>
                </div>
            </div>
        </footer>
    );
}
