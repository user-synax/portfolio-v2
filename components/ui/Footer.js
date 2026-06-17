import { socials } from "@/lib/data";

export default function Footer() {
    return (
        <footer
            className="border-t"
            style={{
                borderColor: "rgba(38,70,83,0.6)",
            }}
        >
            <div className="max-w-[960px] mx-auto px-6 py-6 flex items-center justify-between">
                <p className="text-xs text-[#8b9ab0]">
                    © 2025 Ayush. Built solo.
                </p>
                <div className="flex items-center gap-4">
                    <a
                        href={socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 text-sm"
                    >
                        GitHub
                    </a>
                    <a
                        href={socials.shiplog}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 text-sm"
                    >
                        Shiplog
                    </a>
                </div>
            </div>
        </footer>
    );
}
