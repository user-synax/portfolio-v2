import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Projects() {
    const featuredProjects = projects.filter((project) => project.featured);

    return (
        <section id="projects" className="py-12 scroll-mt-14">
            {/* Section label */}
            <FadeIn delay={0}>
                <p className="text-xs font-mono tracking-widest uppercase text-[#e9c46a] mb-2">
                    Projects
                </p>
                {/* Heading */}
                <h2 className="font-display text-3xl font-bold text-[#f0f0f0] mb-2">
                    Things I Built & Shipped
                </h2>
                {/* Subtext */}
                <p className="text-sm text-[#8b9ab0] mb-8">
                    All projects are live and production-grade. Built solo, no team.
                </p>
            </FadeIn>
            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featuredProjects.map((project, index) => (
                    <FadeIn key={project.id} delay={Math.min(index * 80, 240)}>
                        <ProjectCard
                            name={project.name}
                            tagline={project.tagline}
                            stack={project.stack}
                            liveUrl={project.liveUrl}
                            githubUrl={project.githubUrl}
                        />
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}
