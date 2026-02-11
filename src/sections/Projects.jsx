import React from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Cloud } from 'lucide-react';

const projects = [
    {
        title: "Procurement Management Portal",
        category: "Logistics",
        role: "Java Spring Boot Developer",
        description: "Designed database architecture and developed backend for 3 portals. Managed a 2-member backend team.",
        tech: ["Java", "Spring Boot", "MySQL", "Redis", "AWS"],
        icon: <Server size={40} className="text-blue-400" />
    },
    {
        title: "AwayTogether",
        category: "Hospitality",
        role: "Backend Developer",
        description: "Built scalable backend systems for 2 web portals and 1 mobile app using Clean Architecture.",
        tech: ["Java", "Spring Boot", "Docker", "MySQL", "AWS"],
        icon: <Cloud size={40} className="text-purple-400" />
    },
    {
        title: "DLO",
        category: "Low Code Platform",
        role: "Java Spring Boot Developer",
        description: "Designed and implemented REST APIs, documented with Swagger, and built scalable secure features.",
        tech: ["Agile", "REST APIs", "Swagger", "Spring Boot"],
        icon: <Database size={40} className="text-emerald-400" />
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-black text-white bg-opacity-95">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="text-blue-500 font-medium tracking-wider uppercase text-sm">Portfolio</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2">
                        Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Projects</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 hover:border-blue-500/30 transition-all hover:-translate-y-2 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                                {project.icon}
                            </div>

                            <div className="mb-4">
                                <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                    {project.category}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">
                                        {t}
                                    </span>
                                ))}
                            </div>


                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
