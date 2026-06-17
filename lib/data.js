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
        { value: "Delhi", label: "Based In" },
    ],
};

export const socials = {
    github: "https://github.com/user-synax",
    shiplog: "https://shiplog.usersynax.dev",
    twitter: "https://x.com/User_Synax",
};

export const projects = [
    {
        id: "campusx",
        name: "CampusX",
        tagline:
            "Social platform for Indian college students — posts, polls, Campus Coins, communities, PWA.",
        stack: ["Next.js 15", "MongoDB", "NextAuth v5", "Tailwind", "Razorpay"],
        liveUrl: "https://campus-x-rho.vercel.app",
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
        id: "shakt",
        name: "Shakt",
        tagline:
            "Knowledge base and community platform for the Shakta Sampradaya tradition.",
        stack: ["Next.js 15", "MongoDB", "NextAuth v5", "Tailwind"],
        liveUrl: "https://shakt.usersynax.dev",
        githubUrl: "",
        featured: true,
    },
    {
        id: "pixlroom",
        name: "Pixlroom",
        tagline:
            "Virtual 2D pixel study rooms with real-time presence, Pomodoro timer, and XP system.",
        stack: [
            "Next.js 15",
            "Liveblocks",
            "PixiJS",
            "Upstash Redis",
            "Cloudinary",
        ],
        liveUrl: "https://pixlroom.usersynax.dev",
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
        items: ["Node.js", "MongoDB", "Mongoose", "REST APIs"],
    },
    {
        category: "Auth & Payments",
        items: ["NextAuth v5", "Razorpay", "Cloudinary"],
    },
    {
        category: "Tools & Deploy",
        items: ["Vercel", "pnpm", "Trae IDE", "Git", "GitHub"],
    },
];
