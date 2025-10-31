import React from "react";
import {
    FaReact,
    FaPython,
    FaJava,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaDatabase,
    FaGitAlt,
} from "react-icons/fa";
import {
    SiNextdotjs,
    SiTypescript,
    SiGo,
    SiRust,
    SiMongodb,
    SiTensorflow,
    SiTailwindcss,
} from "react-icons/si";

const techStacks = [
    { name: "React", icon: <FaReact className="text-sky-400 text-4xl" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-gray-100 text-4xl" /> },
    { name: "Python", icon: <FaPython className="text-yellow-400 text-4xl" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-400 text-4xl" /> },
    { name: "Go", icon: <SiGo className="text-cyan-400 text-4xl" /> },
    { name: "Rust", icon: <SiRust className="text-orange-500 text-4xl" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-4xl" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-400 text-4xl" /> },
    { name: "TensorFlow", icon: <SiTensorflow className="text-yellow-500 text-4xl" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss className="text-sky-300 text-4xl" /> },
    { name: "Java", icon: <FaJava className="text-orange-400 text-4xl" /> },
    { name: "HTML5", icon: <FaHtml5 className="text-red-400 text-4xl" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-500 text-4xl" /> },
    { name: "Database", icon: <FaDatabase className="text-[#a3c2c2] text-4xl" /> },
    { name: "Git", icon: <FaGitAlt className="text-orange-500 text-4xl" /> },
];

const ExploreByTechStack = () => {
    return (
        <section className="relative bg-[#070a0a] text-[#e1ebea] px-6 py-20 overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-[#727ba1] rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#a3c2c2] rounded-full blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>

            <div className="relative z-10 max-w-7xl mx-auto text-center">
                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-left text-[#a3c2c2]">
                    Explore by Tech Stack
                </h2>
                {/* Tech Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
                    {techStacks.map((tech, i) => (
                        <div
                            key={i}
                            className="group w-36 h-36 bg-[#1a1f23] rounded-2xl border border-[#435064] flex flex-col items-center justify-center gap-3 hover:scale-105 hover:border-[#a3c2c2] transition-all duration-300 shadow-lg hover:shadow-[#a3c2c2]/20 cursor-pointer"
                        >
                            <div className="text-5xl">{tech.icon}</div>
                            <p className="font-semibold text-sm group-hover:text-[#a3c2c2] transition">
                                {tech.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExploreByTechStack;
