import React from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Cloud, ExternalLink } from 'lucide-react';

const projects = [
    {
        title: "Procurement Management Portal",
        category: "Logistics",
        role: "Java Spring Boot Developer",
        description: "Designed database architecture and developed backend for 3 portals. Managed a 2-member backend team.",
        tech: ["Java", "Spring Boot", "MySQL", "Redis", "AWS"],
        icon: <Server size={24} />
    },
    {
        title: "AwayTogether",
        category: "Hospitality",
        role: "Backend Developer",
        description: "Built scalable backend systems for 2 web portals and 1 mobile app using Clean Architecture.",
        tech: ["Java", "Spring Boot", "Docker", "MySQL", "AWS"],
        icon: <Cloud size={24} />
    },
    {
        title: "DLO",
        category: "Low Code Platform",
        role: "Java Spring Boot Developer",
        description: "Designed and implemented REST APIs, documented with Swagger, and built scalable secure features.",
        tech: ["Agile", "REST APIs", "Swagger", "Spring Boot"],
        icon: <Database size={24} />
    }
];

import { useRef } from 'react';
import { useMousePosition } from '../hooks/useMousePosition';

const ProjectCard = ({ project, index }) => {
    const cardRef = useRef(null);
    useMousePosition(cardRef);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group"
        >
            <div 
                ref={cardRef}
                className="mac-glass glow-card rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-500 group-hover:scale-[1.02] group-hover:border-black/20 dark:group-hover:border-white/20"
            >
                <div className="flex items-center justify-between px-6 py-4 border-b border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 relative z-10">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full mac-button-red"></div>
                        <div className="w-2.5 h-2.5 rounded-full mac-button-yellow"></div>
                        <div className="w-2.5 h-2.5 rounded-full mac-button-green"></div>
                    </div>
                    <span className="text-gray-400 dark:text-white/10 text-[9px] tracking-widest uppercase">PROJ_{index}.JSON</span>
                </div>
                
                <div className="p-8 flex-grow flex flex-col relative z-10">
                    <div className="flex items-center justify-between mb-8">
                        <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-gray-400 dark:text-white/40 group-hover:text-mac-blue group-hover:border-mac-blue/30 transition-all">
                            {project.icon}
                        </div>
                        <span className="text-[10px] tracking-widest text-gray-400 dark:text-white/20 uppercase font-bold">{project.category}</span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-mac-blue transition-colors">{project.title}</h3>
                    <p className="text-gray-500 dark:text-white/40 text-xs mb-6 leading-relaxed flex-grow">
                        {project.description}
                    </p>

                    <div className="mt-auto">
                        <div className="flex flex-wrap gap-2 mb-8">
                            {project.tech.map((t, i) => (
                                <span key={i} className="text-[9px] text-gray-500 dark:text-white/30 bg-black/5 dark:bg-white/5 px-2 py-1 rounded-md border border-black/5 dark:border-white/5">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-transparent text-gray-800 dark:text-white font-mono transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-gray-400 dark:text-white/20 text-xs mb-4 tracking-widest uppercase">
                        03 // Projects
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Selected <span className="text-gray-400 dark:text-white/40">Works</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;


