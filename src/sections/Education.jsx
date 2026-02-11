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
        <section id="education" className="py-20 bg-black text-white bg-opacity-95">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Education <span className="text-purple-500">History</span>
                    </h2>
                    <div className="h-1 w-24 bg-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="space-y-6">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group flex flex-col md:flex-row md:items-center justify-between bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors"
                        >
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                    <GraduationCap size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{edu.institution}</h3>
                                    <p className="text-gray-400 font-medium">{edu.detail}</p>
                                </div>
                            </div>

                            <div className="mt-4 md:mt-0 flex items-center gap-2 text-gray-500 text-sm bg-black/30 px-3 py-1 rounded-full border border-white/5">
                                <Calendar size={14} />
                                {edu.period}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
