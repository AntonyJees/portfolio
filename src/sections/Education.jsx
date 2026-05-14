import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const education = [
    {
        detail: "Master’s in Artificial Intelligence",
        institution: "IU International University of Applied Sciences, Berlin",
        period: "2025 – Present",
        status: "Current"
    },
    {
        detail: "BSc Computer Science",
        institution: "College of Applied Science Puthenvelikkara",
        period: "2017 – 2020",
        status: "Completed"
    },
    {
        detail: "HSE",
        institution: "Ambookan Kochuvarkey Memorial Higher Secondary School",
        period: "2015 – 2017",
        status: "Completed"
    },
    {
        detail: "SSLC",
        institution: "Elenthikara High School",
        period: "2015",
        status: "Completed"
    }
];

const Education = () => {
    return (
        <section id="education" className="py-24 bg-transparent text-gray-800 dark:text-white font-mono transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <div className="text-gray-400 dark:text-white/20 text-xs mb-4 tracking-widest uppercase">
                        05 // Education
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Academic <span className="text-gray-400 dark:text-white/40">History</span>
                    </h2>
                </motion.div>

                <div className="space-y-6">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="mac-glass rounded-2xl overflow-hidden group">
                                <div className="flex items-center justify-between px-6 py-4 border-b border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full mac-button-red"></div>
                                        <div className="w-2.5 h-2.5 rounded-full mac-button-yellow"></div>
                                        <div className="w-2.5 h-2.5 rounded-full mac-button-green"></div>
                                    </div>
                                    <span className="text-gray-400 dark:text-white/10 text-[9px] tracking-widest uppercase font-bold">EDU_RECORD_{index}.LOG</span>
                                </div>
                                
                                <div className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-start gap-6">
                                        <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-gray-400 dark:text-white/40 group-hover:text-mac-blue group-hover:border-mac-blue/30 transition-all">
                                            <GraduationCap size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 tracking-tight group-hover:text-mac-blue transition-colors">
                                                {edu.institution}
                                            </h3>
                                            <p className="text-gray-500 dark:text-white/40 text-sm font-medium">{edu.detail}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 text-[10px] text-gray-400 dark:text-white/30 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-lg border border-black/10 dark:border-white/10 tracking-widest uppercase">
                                        <Calendar size={14} className="text-mac-blue/50" />
                                        {edu.period}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
