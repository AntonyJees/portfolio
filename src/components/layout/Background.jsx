import React from 'react';
import { useTheme } from '../ThemeContext';

const Background = () => {
    const { theme } = useTheme();

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            {/* Animated Blobs */}
            <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] mix-blend-multiply filter opacity-20 animate-blob ${
                theme === 'dark' ? 'bg-blue-600' : 'bg-blue-400'
            }`}></div>
            <div className={`absolute top-[10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] mix-blend-multiply filter opacity-20 animate-blob animation-delay-2000 ${
                theme === 'dark' ? 'bg-purple-600' : 'bg-purple-400'
            }`}></div>
            <div className={`absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full blur-[120px] mix-blend-multiply filter opacity-20 animate-blob animation-delay-4000 ${
                theme === 'dark' ? 'bg-pink-600' : 'bg-pink-400'
            }`}></div>
            
            {/* Grid Pattern */}
            <div className={`absolute inset-0 opacity-[0.03] dark:opacity-[0.05] ${
                theme === 'dark' ? 'bg-[url("https://grainy-gradients.vercel.app/noise.svg")]' : 'bg-[url("https://grainy-gradients.vercel.app/noise.svg")]'
            }`} style={{ backgroundSize: '200px' }}></div>
        </div>
    );
};

export default Background;
