import { socials } from "@/lib/data";

export function JsonLd() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Ayush",
        url: "https://usersynax.dev",
        jobTitle: "Full-Stack Developer",
        description:
            "Self-taught full-stack developer building and shipping production-grade web applications solo.",
        sameAs: [socials.github, socials.shiplog],
        knowsAbout: [
            "Next.js",
            "React",
            "MongoDB",
            "Node.js",
            "Tailwind CSS",
            "Full-Stack Web Development",
        ],
    };
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
