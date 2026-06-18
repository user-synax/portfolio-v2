const SKILL_ICONS = {
    "Next.js 15": "nextjs",
    React: "react",
    "Tailwind CSS": "tailwindcss",
    "shadcn/ui": "shadcn",
    Zustand: "zustand",
    "Node.js": "nodejs",
    MongoDB: "mongodb",
    Mongoose: "mongodb",
    "REST APIs": "api",
    "NextAuth v5": "nextauthjs",
    Razorpay: "razorpay",
    Cloudinary: "cloudinary",
    Vercel: "vercel",
    pnpm: "pnpm",
    "Trae IDE": "vscode",
    Git: "git",
    GitHub: "github",
};

export default function StackBadge({ name }) {
    const iconId = SKILL_ICONS[name];
    const iconUrl = iconId ? `https://skillicons.dev/icons?i=${iconId}` : null;

    return (
        <span className="inline-flex items-center gap-3 bg-[#264653]/40 border border-[rgba(38,70,83,0.5)] rounded-xl px-5 py-4 text-sm font-medium text-[#f0f0f0] hover:border-[#2a9d8f] hover:text-[#2a9d8f] transition-all duration-200 border-l-3 border-l-transparent hover:border-l-[#2a9d8f] hover:bg-[#264653]/60">
            {iconUrl && (
                <img
                    src={iconUrl}
                    alt={`${name} icon`}
                    className="w-6 h-6"
                    loading="lazy"
                />
            )}
            {name}
        </span>
    );
}
