import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-transparent text-gray-800 dark:text-white py-12 border-t border-black/5 dark:border-white/5 font-mono transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <p className="text-gray-500 dark:text-white/40 text-sm tracking-tight">
                            <span className="text-mac-blue font-bold">© {new Date().getFullYear()}</span> — Built by <span className="text-gray-800 dark:text-white font-bold">Antony Jees</span>
                        </p>
                        <p className="text-gray-400 dark:text-white/10 text-[10px] mt-2 tracking-[0.3em] uppercase">
                            System: Stable / 200 OK
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <a
                            href="https://github.com/AntonyJees"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-gray-400 dark:text-white/30 hover:text-gray-800 dark:hover:text-white hover:border-black/30 dark:hover:border-white/30 hover:bg-black/10 dark:hover:bg-white/10 transition-all"
                        >
                            <Github size={18} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/antonyjees/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-gray-400 dark:text-white/30 hover:text-gray-800 dark:hover:text-white hover:border-black/30 dark:hover:border-white/30 hover:bg-black/10 dark:hover:bg-white/10 transition-all"
                        >
                            <Linkedin size={18} />
                        </a>
                        <a
                            href="mailto:antonyjees007@gmail.com"
                            className="p-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-gray-400 dark:text-white/30 hover:text-gray-800 dark:hover:text-white hover:border-black/30 dark:hover:border-white/30 hover:bg-black/10 dark:hover:bg-white/10 transition-all"
                        >
                            <Mail size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};


export default Footer;

