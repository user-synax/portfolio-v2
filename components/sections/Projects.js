"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectDrawer from "@/components/ui/ProjectDrawer";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const featuredProjects = projects.filter((project) => project.featured);

    const handleProjectClick = (project) => {
        setSelectedProject(project);
        setIsDrawerOpen(true);
    };

    const handleCloseDrawer = () => {
        setIsDrawerOpen(false);
        setTimeout(() => setSelectedProject(null), 200);
    };

    return (
        <section id="projects" className="py-16 md:py-24 scroll-mt-14">
            <div className="max-w-5xl mx-auto px-6">
                <FadeIn delay={0}>
                    <div className="max-w-3xl">
                        <p className="text-xs font-mono tracking-[0.3em] uppercase text-[#e9c46a] mb-3">
                            Projects
                        </p>
                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#f0f0f0] mb-4">
                            Things I Built & Shipped
                        </h2>
                        <p className="text-base md:text-lg text-[#8b9ab0] leading-relaxed">
                            A selection of products, tools, and platforms I
                            designed, built, and deployed independently.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5 mt-10 md:mt-14">
                    {featuredProjects.map((project, index) => (
                        <FadeIn
                            key={project.id}
                            delay={Math.min(index * 80, 240)}
                        >
                            <ProjectCard
                                project={project}
                                onClick={() => handleProjectClick(project)}
                            />
                        </FadeIn>
                    ))}
                </div>
            </div>

            <ProjectDrawer
                project={selectedProject}
                isOpen={isDrawerOpen}
                onClose={handleCloseDrawer}
            />
        </section>
    );
}
