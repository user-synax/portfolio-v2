import { Syne, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Shell from "@/components/ui/Shell";
import { JsonLd } from "@/components/ui/JsonLd";

const syne = Syne({
    weight: ["600", "700", "800"],
    variable: "--font-syne",
    subsets: ["latin"],
});

const inter = Inter({
    weight: ["400", "500", "600"],
    variable: "--font-inter",
    subsets: ["latin"],
});

export const metadata = {
    title: {
        default: "Ayush — Full-Stack Developer",
        template: "%s | Ayush",
    },
    description:
        "Self-taught full-stack developer from Delhi. I build and ship production-grade web apps solo — from auth to deployment.",
    keywords: [
        "Full Stack Developer",
        "Next.js Developer",
        "React Developer",
        "Delhi Developer",
        "Freelance Developer India",
        "Solo Developer",
        "Web Developer Portfolio",
    ],
    authors: [{ name: "Ayush", url: "https://usersynax.dev" }],
    creator: "Ayush",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://usersynax.dev",
        title: "Ayush — Full-Stack Developer",
        description:
            "Self-taught full-stack developer from Delhi. Building and shipping full-stack web products solo.",
        siteName: "Ayush Portfolio",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Ayush — Full-Stack Developer",
            },
        ],
    },
    icons: {
        icon: "/favicon.ico",
        shortcut: "/favicon.ico",
        apple: "/apple-touch-icon.png",
    },
    alternates: {
        canonical: "https://usersynax.dev",
    },
    twitter: {
        card: "summary_large_image",
        title: "Ayush — Full-Stack Developer",
        description:
            "Full-stack developer building production-grade web applications with Next.js, TypeScript, PostgreSQL, and modern cloud infrastructure.",
        images: ["/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    metadataBase: new URL("https://usersynax.dev"),
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="en"
            className={`${syne.variable} ${inter.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <JsonLd />
                <Navbar />
                <Shell>{children}</Shell>
                <Footer />
            </body>
        </html>
    );
}
