import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Download } from "lucide-react";
import { Link } from "react-scroll";
import antonyJeesImg from "../assets/images/antonyjees.png";

const Hero = () => {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
        >
            {/* Dynamic Background Pattern */}
            <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black"></div>

            {/* Animated Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-12 md:gap-20">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center md:text-left max-w-2xl"
                    >
                        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
                            <span className="text-blue-400 text-sm font-medium tracking-wide">
                                Available for new opportunities
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white leading-tight">
                            Hi, I'm <br />
                            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Antony Jees</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light leading-relaxed">
                            Software Engineer & AI Master's Student.
                            <br />
                            <span className="text-gray-400 text-lg">
                                AI Master’s student | 3+ years Software Engineer | Turning code into intelligent solutions.
                            </span>
                        </p>

                        <div className="flex flex-col sm:flex-row items-center md:justify-start justify-center gap-4">
                            <Link
                                to="projects"
                                smooth={true}
                                duration={500}
                                className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-lg hover:shadow-blue-500/25 flex items-center gap-2 cursor-pointer"
                            >
                                View Projects
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="contact"
                                smooth={true}
                                duration={500}
                                className="px-8 py-3.5 rounded-full border border-white/20 hover:bg-white/5 text-white font-medium transition-all backdrop-blur-sm flex items-center gap-2 cursor-pointer"
                            >
                                Contact Me
                                <Mail size={18} />
                            </Link>

                            <a
                                href="/Antony_Jees_CV.pdf"
                                download="Antony_Jees_CV.pdf"
                                className="px-8 py-3.5 rounded-full border border-white/20 hover:bg-white/5 text-white font-medium transition-all backdrop-blur-sm flex items-center gap-2 cursor-pointer"
                            >
                                Download CV
                                <Download size={18} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="w-64 h-64 md:w-80 md:h-80 relative z-10">
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                            <div className="w-full h-full rounded-full border-4 border-white/10 bg-black/50 backdrop-blur-sm overflow-hidden shadow-2xl relative">
                                <img
                                    src={antonyJeesImg}
                                    alt="Antony Jees"
                                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity hover:scale-105 duration-500"
                                />
                                {/* Overlay/Fallback if image fails or for style */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 mix-blend-overlay"></div>
                            </div>

                            {/* Decorative Elements around image */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"></div>
                            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-purple-500/20 rounded-full blur-xl"></div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-gray-500 text-sm uppercase tracking-widest">Scroll</span>
                <div className="w-0.5 h-16 bg-gradient-to-b from-blue-500 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
