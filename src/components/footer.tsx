
import React from 'react';
import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa';
import { profile } from '@/data/profile';

export const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-900 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">

                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500 mb-2">
                        {profile.name}
                    </h2>
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} {profile.name}. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <a
                        href={profile.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-emerald-400 transition-colors text-2xl"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin />
                    </a>
                    <a
                        href={profile.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-emerald-400 transition-colors text-2xl"
                        aria-label="GitHub"
                    >
                        <FaGithub />
                    </a>
                    <a
                        href={profile.resumeUrl}
                        download
                        className="text-slate-400 hover:text-emerald-400 transition-colors text-2xl"
                        aria-label="Download CV"
                    >
                        <FaFileDownload />
                    </a>
                </div>
            </div>
        </footer>
    );
};
