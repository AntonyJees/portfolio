import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black/80 text-white py-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="text-center md:text-left">
                    <p className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                        Antony Jees
                    </p>
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} Antony Jees. Built with passion.
                    </p>
                </div>

                <div className="flex space-x-6">
                    <a
                        href="https://github.com/StartYourCode" // Placeholder, user didn't provide specific URL but I'll update later or use #
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/antonyjees/" // Placeholder
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <Linkedin size={20} />
                    </a>
                    <a
                        href="mailto:antonyjees007@gmail.com"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
