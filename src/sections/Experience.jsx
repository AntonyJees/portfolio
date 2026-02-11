import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
    {
        title: "Software Engineer",
        company: "FLYCATCH INFOTECH PRIVATE LIMITED",
        period: "2022 – 2025",
        description: "Core member of the development team specializing in backend systems.",
        details: [
            "Developed and maintained scalable, high-performance backend applications using Java and Spring Boot, adhering to clean architecture and best coding practices.",
            "Designed and optimized database schemas and system architecture in collaboration with SMEs and solution architects, ensuring data integrity and system scalability.",
            "Built and secured RESTful APIs for distributed systems, implementing JWT authentication and API security best practices.",
            "Applied Microservices architecture and SOLID principles to deliver robust, maintainable, and production-ready backend solutions.",
            "Worked in Agile cross-functional teams and contributed to CI/CD pipelines, code reviews, and performance optimization to enhance system reliability."
        ]
    },
    // Add more experiences if needed, currently only one role listed in prompts but I'll add education as "experience" or keep separate? 
    // User asked for "Experience Timeline" and "Education Section" separately.
];

// ... existing imports

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Professional <span className="text-purple-500">Experience</span>
                    </h2>
                    <div className="h-1 w-24 bg-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line - Only show if more than 1 item */}
                    {experiences.length > 1 && (
                        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent"></div>
                    )}

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className={`flex flex-col md:flex-row ${experiences.length > 1 && index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    } items-center justify-center gap-8`}
                            >
                                {/* Only use zig-zag layout if multiple items */}
                                {experiences.length > 1 ? (
                                    <>
                                        <div className="hidden md:block w-5/12"></div>
                                        <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-black z-10 shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
                                        <div className="w-full md:w-5/12 pl-8 md:pl-0">
                                            <ExperienceCard exp={exp} />
                                        </div>
                                    </>
                                ) : (
                                    <div className="w-full max-w-4xl">
                                        <ExperienceCard exp={exp} />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const ExperienceCard = ({ exp }) => (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl hover:border-purple-500/50 transition-colors shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
            <div>
                <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                <div className="flex items-center gap-2 text-purple-400 font-medium">
                    <Briefcase size={18} />
                    {exp.company}
                </div>
            </div>
            <div className="flex items-center gap-2 text-gray-400 bg-white/5 px-4 py-2 rounded-full w-fit">
                <Calendar size={16} /> {exp.period}
            </div>
        </div>

        <p className="text-gray-300 mb-6 text-lg leading-relaxed">{exp.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exp.details.map((detail, i) => (
                <div key={i} className="flex items-start gap-3 text-gray-400 group">
                    <span className="w-1.5 h-1.5 mt-2.5 rounded-full bg-blue-500 group-hover:bg-purple-500 transition-colors"></span>
                    <span className="text-sm">{detail}</span>
                </div>
            ))}
        </div>
    </div>
);

export default Experience;
