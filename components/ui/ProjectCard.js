"use client";

export default function ProjectCard({ project, onClick }) {
    return (
        <div
            className="group border rounded-xl md:rounded-2xl p-5 md:p-6 transition-all duration-200 ease cursor-pointer hover:-translate-y-1"
            style={{
                backgroundColor: "rgba(38,70,83,0.25)",
                borderColor: "rgba(38,70,83,0.6)",
            }}
            onClick={onClick}
        >
            <style jsx>{`
                .group:hover {
                    border-color: #2a9d8f !important;
                }
            `}</style>
            {/* Top row */}
            <div className="flex justify-between items-start mb-3">
                <h3 className="font-display text-xl md:text-2xl font-bold text-[#f0f0f0]">
                    {project.name}
                </h3>
                <div className="flex gap-3">
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 hover:-translate-y-0.5 transition-transform duration-150"
                            aria-label={`View ${project.name} on GitHub`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            GitHub
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 hover:-translate-y-0.5 transition-transform duration-150"
                            aria-label={`View ${project.name} live`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            Live
                        </a>
                    )}
                </div>
            </div>
            {/* Tagline */}
            <p className="text-sm md:text-base text-[#8b9ab0] leading-relaxed mb-4">
                {project.tagline}
            </p>
            {/* Stack pills */}
            <div className="flex flex-wrap gap-2 mb-5">
                {project.stack.map((item, index) => (
                    <span
                        key={index}
                        className="text-xs font-mono px-2 py-1 rounded-sm border"
                        style={{
                            color: "#e9c46a",
                            backgroundColor: "rgba(233,196,106,0.1)",
                            borderColor: "rgba(233,196,106,0.2)",
                        }}
                    >
                        {item}
                    </span>
                ))}
            </div>
            {/* Bottom link */}
            <div
                className="text-sm transition-colors duration-150 flex items-center gap-1"
                style={{
                    color: "#2a9d8f",
                }}
            >
                View Details{" "}
                <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
                    →
                </span>
            </div>
        </div>
    );
}
