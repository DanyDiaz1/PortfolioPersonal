
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionContainer } from '@/components/ui/section-container';
import { ProjectCard } from './project-card';
import { projects, allTags } from '@/data/projects';
import clsx from 'clsx';

export const ProjectsSection = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredProjects = activeFilter === "All"
        ? projects
        : projects.filter(project => project.technologies.includes(activeFilter));

    return (
        <SectionContainer id="projects" className="bg-slate-950">
            <div className="mb-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Featured Projects
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    A selection of backend-focused applications demonstrating microservices, API development, and database architecture.
                </p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
                <button
                    onClick={() => setActiveFilter("All")}
                    className={clsx(
                        "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
                        activeFilter === "All"
                            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                            : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                    )}
                >
                    All Projects
                </button>
                {allTags.map((tag) => (
                    <button
                        key={tag}
                        onClick={() => setActiveFilter(tag)}
                        className={clsx(
                            "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
                            activeFilter === tag
                                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                        )}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence mode='popLayout'>
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredProjects.length === 0 && (
                <div className="text-center py-20 text-slate-500">
                    No projects found with this filter.
                </div>
            )}
        </SectionContainer>
    );
};
