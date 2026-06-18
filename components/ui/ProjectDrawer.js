"use client";

import { X, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProjectDrawer({ project, isOpen, onClose }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
        } else {
            const timer = setTimeout(() => setIsVisible(false), 200);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!project) return null;

    return (
        <div className="fixed inset-0 z-50 pointer-events-none">
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-black/70 transition-all duration-300 ease-out ${
                    isVisible
                        ? "backdrop-blur-sm opacity-100 pointer-events-auto"
                        : "backdrop-blur-none opacity-0 pointer-events-none"
                }`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={`absolute bottom-0 left-0 right-0 bg-[#0d1117] border-t border-white/10 rounded-t-3xl max-h-[80vh] overflow-y-auto transition-all duration-300 ease-out ${
                    isVisible
                        ? "translate-y-0 opacity-100 pointer-events-auto"
                        : "translate-y-full opacity-0 pointer-events-none"
                }`}
            >
                <div className="max-w-4xl mx-auto px-6 py-6">
                    {/* Close button */}
                    <div className="flex justify-end mb-6">
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[#8b9ab0] hover:text-[#f0f0f0] transition-all duration-150"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Header */}
                    <div className="mb-8">
                        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#f0f0f0] mb-4">
                            {project.name}
                        </h2>
                        <p className="text-lg md:text-xl text-[#8b9ab0]">
                            {project.tagline}
                        </p>
                    </div>

                    {/* CTA buttons */}
                    <div className="flex flex-wrap gap-4 mb-10">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#e76f51] text-white font-medium hover:bg-[#d4604a] transition-colors duration-150"
                            >
                                View Live <ExternalLink size={16} />
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-[#f0f0f0] hover:bg-white/[0.06] transition-colors duration-150"
                            >
                                View Code <ExternalLink size={16} />
                            </a>
                        )}
                    </div>

                    {/* Stack */}
                    <div>
                        <p className="text-xs font-mono tracking-[0.3em] uppercase text-[#e9c46a] mb-4">
                            Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {project.stack.map((item, index) => (
                                <span
                                    key={index}
                                    className="rounded-md px-4 py-2 bg-[#264653]/40 border border-[rgba(38,70,83,0.5)] text-sm font-medium text-[#f0f0f0]"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
