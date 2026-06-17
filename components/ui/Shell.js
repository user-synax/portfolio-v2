export default function Shell({ children }) {
    return (
        <div className="w-full min-h-screen bg-[#0d1117] relative overflow-x-hidden">
            {/* Left Gutter */}
            <div
                className="hidden lg:block absolute top-0 left-0 bottom-0"
                style={{
                    width: "calc((100vw - 960px) / 2)",
                    background:
                        "repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(38,70,83,0.2) 5px, rgba(38,70,83,0.2) 6px)",
                }}
            />
            {/* Right Gutter */}
            <div
                className="hidden lg:block absolute top-0 right-0 bottom-0"
                style={{
                    width: "calc((100vw - 960px) / 2)",
                    background:
                        "repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(38,70,83,0.2) 5px, rgba(38,70,83,0.2) 6px)",
                }}
            />
            {/* Left Edge Line */}
            <div
                className="hidden lg:block absolute top-0 bottom-0"
                style={{
                    left: "calc((100vw - 960px) / 2)",
                    width: "1px",
                    background: "rgba(38,70,83,0.6)",
                }}
            />
            {/* Right Edge Line */}
            <div
                className="hidden lg:block absolute top-0 bottom-0"
                style={{
                    right: "calc((100vw - 960px) / 2)",
                    width: "1px",
                    background: "rgba(38,70,83,0.6)",
                }}
            />
            {/* Content Column */}
            <div className="max-w-[960px] mx-auto px-6 relative z-10">
                {children}
            </div>
        </div>
    );
}
