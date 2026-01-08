import React from 'react';
import {
    SiSpringboot,
    SiHibernate,
    SiMysql,
    SiGit,
    SiGithub,
    SiApachemaven,
    SiJsonwebtokens
} from "react-icons/si";
import { FaJava, FaServer, FaShieldAlt, FaNetworkWired, FaDesktop } from "react-icons/fa";
import { SectionContainer } from '@/components/ui/section-container';

const techs = [
    { name: "Java", icon: FaJava, color: "text-red-500" },
    { name: "Spring Boot", icon: SiSpringboot, color: "text-green-500" },
    { name: "Spring Security", icon: FaShieldAlt, color: "text-green-600" },
    { name: "JWT", icon: SiJsonwebtokens, color: "text-pink-500" },
    { name: "Hibernate", icon: SiHibernate, color: "text-amber-600" },
    { name: "MySQL", icon: SiMysql, color: "text-blue-500" },
    { name: "Maven", icon: SiApachemaven, color: "text-orange-600" },
    { name: "REST APIs", icon: FaNetworkWired, color: "text-slate-400" },
    { name: "Microservices", icon: FaServer, color: "text-slate-300" },
    { name: "JavaFX", icon: FaDesktop, color: "text-blue-400" },
    { name: "Git", icon: SiGit, color: "text-orange-500" },
    { name: "GitHub", icon: SiGithub, color: "text-white" },
];

export const TechStack = () => {
    return (
        <div className="bg-slate-900/50 border-y border-slate-800">
            <SectionContainer>
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Technical Skills</h2>
                    <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                    {techs.map((tech) => (
                        <div
                            key={tech.name}
                            className="group flex flex-col items-center justify-center p-4 rounded-xl hover:bg-slate-800/50 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <tech.icon className={`text-4xl md:text-5xl mb-3 ${tech.color} group-hover:scale-110 transition-transform duration-300`} />
                            <span className="text-slate-400 text-sm font-medium group-hover:text-white transition-colors">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </div>
            </SectionContainer>
        </div>
    );
};
