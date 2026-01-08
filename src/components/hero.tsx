
"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFileDownload } from "react-icons/fa";
import { profile } from "@/data/profile";
import { SectionContainer } from "@/components/ui/section-container";

export const Hero = () => {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
            {/* Background Grid Pattern (Optional subtle texture) */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <SectionContainer className="relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <span className="text-emerald-400 font-medium tracking-wide uppercase text-sm md:text-base">
                        Portfolio
                    </span>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                        Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">{profile.name}</span>
                    </h1>

                    <h2 className="text-2xl md:text-3xl text-slate-300 font-medium">
                        {profile.role}
                    </h2>

                    <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg leading-relaxed">
                        {profile.summary}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
                        <a
                            href={profile.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition flex items-center gap-2"
                        >
                            <FaLinkedin className="text-xl" />
                            LinkedIn
                        </a>

                        <a
                            href={profile.social.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-medium transition flex items-center gap-2 border border-slate-700"
                        >
                            <FaGithub className="text-xl" />
                            GitHub
                        </a>

                        <a
                            href={profile.resumeUrl}
                            download
                            className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition flex items-center gap-2"
                        >
                            <FaFileDownload className="text-xl" />
                            Download CV
                        </a>
                    </div>
                </motion.div>
            </SectionContainer>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
                <span className="text-sm">Scroll Down</span>
            </div>
        </div>
    );
};
