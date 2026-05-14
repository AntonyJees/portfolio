import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
    {
        title: "Software Engineer",
        company: "FLYCATCH INFOTECH",
        period: "2022 – 2025",
        description: "Core member of the development team specializing in backend systems.",
        details: [
            "Developed high-performance backend applications using Java & Spring Boot.",
            "Designed and optimized database schemas and system architecture.",
            "Built and secured RESTful APIs with JWT authentication.",
            "Applied Microservices architecture and SOLID principles.",
            "Contributed to CI/CD pipelines and performance optimization."
        ]
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-24 bg-transparent text-gray-800 dark:text-white font-mono transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-gray-400 dark:text-white/20 text-xs mb-4 tracking-widest uppercase">
                        02 // Experience
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Career <span className="text-gray-400 dark:text-white/40">Log</span>
                    </h2>
                </motion.div>

                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <ExperienceCard exp={exp} index={index} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ExperienceCard = ({ exp, index }) => (
    <div className="mac-glass rounded-2xl overflow-hidden group">
        {/* Terminal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full mac-button-red"></div>
                <div className="w-3 h-3 rounded-full mac-button-yellow"></div>
                <div className="w-3 h-3 rounded-full mac-button-green"></div>
            </div>
            <span className="text-gray-400 dark:text-white/20 text-[10px] tracking-widest uppercase">JOB_{index}.CONF</span>
        </div>

        <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-12">
                <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-3 tracking-tight">{exp.title}</h3>
                    <div className="flex items-center gap-3 text-gray-500 dark:text-white/40 text-sm">
                        <Briefcase size={16} className="text-mac-blue" />
                        {exp.company}
                    </div>
                </div>
                <div className="flex items-center gap-3 text-gray-500 dark:text-white/40 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-lg border border-black/10 dark:border-white/10 text-xs w-fit backdrop-blur-sm">
                    <Calendar size={14} />
                    {exp.period}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                    <div className="text-[10px] text-gray-400 dark:text-white/20 uppercase tracking-widest mb-4">Description</div>
                    <p className="text-gray-600 dark:text-white/60 text-lg leading-relaxed italic">
                        "{exp.description}"
                    </p>
                </div>
                
                <div className="space-y-4">
                    <div className="text-[10px] text-gray-400 dark:text-white/20 uppercase tracking-widest mb-4">Key Contributions</div>
                    {exp.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-4 text-gray-600 dark:text-white/60 group/item">
                            <span className="text-mac-blue font-bold opacity-40 group-hover/item:opacity-100 transition-opacity">0{i+1}</span>
                            <span className="text-sm leading-relaxed">{detail}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export default Experience;


