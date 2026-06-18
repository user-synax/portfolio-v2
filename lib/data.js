export const siteConfig = {
    name: "Ayush",
    handle: "@usersynax",
    positioning:
        "I build and ship full-stack web products solo — from auth to deployment.",
    aboutText:
        "I'm a self-taught full-stack developer based in Delhi, building and shipping production-grade web apps under the usersynax.dev domain. No degree, no team — just code, ship, iterate. I work across the entire stack: database schemas, auth flows, payment integrations, and deployment. Every project on this site is live, real, and built solo.",
    contactText:
        "Open to freelance projects and full-time roles. Reach out and I'll get back within 24 hours.",
    email: "user-synax@proton.me",
    stats: [
        { value: "6+", label: "Projects Shipped" },
        { value: "Solo", label: "Full-Stack" },
        { value: "India", label: "Based In" },
    ],
};

export const socials = {
    github: "https://github.com/user-synax",
    shiplog: "https://shiplog.usersynax.dev",
    twitter: "https://x.com/User_Synax",
};

export const projects = [
    {
        id: "campuszen",
        name: "CampusZen",
        tagline:
            "Social platform for Indian college students — posts, polls, Campus Coins, communities, PWA. Freemium for students.",
        stack: ["Next.js 15", "MongoDB", "NextAuth v5", "Tailwind", "Razorpay"],
        liveUrl: "https://campuszen.tech",
        githubUrl: "",
        featured: true,
    },
    {
        id: "shiplog",
        name: "Shiplog",
        tagline:
            "Developer identity platform with build logs, streaks, activity heatmap, and custom subdomain routing.",
        stack: [
            "Next.js 15",
            "MongoDB",
            "Cloudinary",
            "Razorpay",
            "NextAuth v5",
        ],
        liveUrl: "https://shiplog.usersynax.dev",
        githubUrl: "",
        featured: true,
    },
    {
        id: "Snapbio",
        name: "Snapbio",
        tagline:
            "Link in bio tool, with tons of themes and customizations. Build your unique online identity in minutes. Upgrade with promo codes.",
        stack: ["Next.js 15", "MongoDB", "NextAuth v5", "Tailwind"],
        liveUrl: "https://Snapbio.usersynax.dev",
        githubUrl: "",
        featured: true,
    },
    {
        id: "KitMint",
        name: "KitMint",
        tagline:
            "Generate a quick brandkit for your brand in minutes. Upgrade with promo codes. Freemium for students.",
        stack: ["Next.js 15", "groq Ai", "Upstash Redis", "Cloudinary"],
        liveUrl: "https://KitMint.vercel.app",
        githubUrl: "",
        featured: true,
    },
];

export const stackItems = [
    {
        category: "Frontend",
        items: ["Next.js 15", "React", "Tailwind CSS", "shadcn/ui", "Zustand"],
    },
    {
        category: "Backend",
        items: ["Node.js", "MongoDB", "Express.js", "REST APIs"],
    },
    {
        category: "Auth & Payments",
        items: ["NextAuth v5", "Stripe", "Cloudinary"],
    },
    {
        category: "Tools & Deploy",
        items: ["Vercel", "pnpm", "Trae IDE", "Git", "GitHub"],
    },
];
