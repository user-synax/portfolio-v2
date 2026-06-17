"use client";

export default function ProjectCard({
    name,
    tagline,
    stack,
    liveUrl,
    githubUrl,
}) {
    return (
        <div
            className="group border rounded-lg p-5 transition-colors duration-200 ease"
            style={{
                backgroundColor: "rgba(38,70,83,0.25)",
                borderColor: "rgba(38,70,83,0.6)",
            }}
        >
            <style jsx>{`
                .group:hover {
                    border-color: #2a9d8f !important;
                }
            `}</style>
            {/* Top row */}
            <div className="flex justify-between items-start mb-3">
                <h3 className="font-display text-xl font-bold text-[#f0f0f0]">
                    {name}
                </h3>
                <div className="flex gap-3">
                    {githubUrl && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 hover:-translate-y-0.5 transition-transform duration-150"
                            aria-label={`View ${name} on GitHub`}
                        >
                            GitHub
                        </a>
                    )}
                    {liveUrl && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8b9ab0] hover:text-[#2a9d8f] transition-colors duration-150 hover:-translate-y-0.5 transition-transform duration-150"
                            aria-label={`View ${name} live`}
                        >
                            Live
                        </a>
                    )}
                </div>
            </div>
            {/* Tagline */}
            <p className="text-sm text-[#8b9ab0] leading-relaxed mb-4">
                {tagline}
            </p>
            {/* Stack pills */}
            <div className="flex flex-wrap gap-2 mb-5">
                {stack.map((item, index) => (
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
            {liveUrl && (
                <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors duration-150"
                    style={{
                        color: "#2a9d8f",
                    }}
                    onMouseOver={(e) => (e.target.style.color = "#f4a261")}
                    onMouseOut={(e) => (e.target.style.color = "#2a9d8f")}
                >
                    View Project{" "}
                    <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
                        →
                    </span>
                </a>
            )}
        </div>
    );
}
