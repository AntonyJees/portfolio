import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    {
        category: "Languages",
        items: ["Java", "Python", "JavaScript", "C", "C++", "PHP"]
    },
    {
        category: "Backend",
        items: ["Spring Boot", "REST APIs", "MySQL", "PostgreSQL", "MS SQL", "Redis"]
    },
    {
        category: "DevOps & Cloud",
        items: ["AWS", "Docker", "Kubernetes", "Jenkins", "GitHub Workflows"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Technical <span className="text-blue-500">Skills</span>
                    </h2>
                    <div className="h-1 w-24 bg-blue-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-blue-500/30 transition-all hover:-translate-y-1"
                        >
                            <h3 className="text-xl font-bold mb-6 text-blue-400 border-b border-white/10 pb-2">
                                {skillGroup.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {skillGroup.items.map((item, i) => (
                                    <span
                                        key={i}
                                        className="px-4 py-2 bg-white/5 text-gray-300 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:text-white transition-colors cursor-default border border-white/5 hover:border-blue-500/30"
                                    >
                                        {item}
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

export default Skills;
