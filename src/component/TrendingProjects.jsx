import React from "react";
import { FaGithub, FaExternalLinkAlt, FaStar, FaCodeBranch, FaBug } from "react-icons/fa";
import { useNavigate } from "react-router";

const projects = [
    {
        id: 1,
        name: "React Starter Kit",
        stars: 1200,
        forks: 320,
        issues: 15,
        language: "JavaScript",
        description: "A modern React boilerplate with routing, state management, TailwindCSS, and best practices for scalable apps.",
        tags: ["React", "Tailwind", "Vite", "Redux"],
        url: "https://github.com/react-boilerplate/react-boilerplate",
        demo: "https://reactstarter.dev",
        logo: "https://raw.githubusercontent.com/github/explore/main/topics/react/react.png",
    },
    {
        id: 2,
        name: "Awesome ML",
        stars: 900,
        forks: 200,
        issues: 5,
        language: "Python",
        description: "A curated list of awesome Machine Learning frameworks, libraries, datasets, and tutorials for beginners to pros.",
        tags: ["Python", "ML", "AI", "TensorFlow"],
        url: "https://github.com/josephmisiti/awesome-machine-learning",
        demo: "https://awesomeml.dev",
        logo: "https://raw.githubusercontent.com/github/explore/main/topics/python/python.png",
    },
    {
        id: 3,
        name: "Game Engine",
        stars: 750,
        forks: 120,
        issues: 22,
        language: "C++",
        description: "A lightweight C++ game engine for building both 2D and 3D projects with physics, rendering, and modular design.",
        tags: ["C++", "OpenGL", "Physics", "Engine"],
        url: "https://github.com/gamedev/game-engine",
        demo: "https://gameengine.dev",
        logo: "https://raw.githubusercontent.com/github/explore/main/topics/cpp/cpp.png",
    },
];

const TrendingProjects = () => {
    const navigate = useNavigate();

    return (
        <section className="w-full bg-[#070a0a] text-[#e1ebea] px-6 py-20">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-left text-[#a3c2c2]">
                    Trending Projects
                </h2>

                <div className="grid md:grid-cols-3 gap-10 w-full">
                    {projects.map((p) => (
                        <div
                            key={p.id}
                            className="relative group bg-[#435064] rounded-2xl shadow-xl flex flex-col h-full overflow-hidden
                                       transform transition duration-500 hover:scale-105 hover:shadow-2xl"
                        >
                            {/* Logo */}
                            <div className="bg-[#727ba1] p-4 flex justify-center items-center border-b border-[#a3c2c2]">
                                <img src={p.logo} alt={p.name} className="h-20 w-20 object-contain" />
                            </div>

                            {/* Info */}
                            <div className="p-6 flex flex-col flex-grow relative">
                                <h3
                                    className="text-2xl font-bold mb-2 group-hover:text-[#a3c2c2] cursor-pointer transition-colors duration-300"
                                    onClick={() => navigate(`/projects/${p.id}`)}
                                >
                                    {p.name}
                                </h3>
                                <p className="text-gray-300 text-sm mb-4 flex-grow">{p.description}</p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {p.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 text-xs rounded-full bg-[#727ba1] text-[#070a0a] font-medium"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Stats */}
                                <div className="flex justify-between text-sm text-gray-200 mb-4">
                                    <span className="flex items-center gap-1">
                                        <FaStar className="text-yellow-400" /> {p.stars}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <FaCodeBranch className="text-green-400" /> {p.forks}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <FaBug className="text-red-400" /> {p.issues}
                                    </span>
                                </div>

                                {/* Buttons */}
                                <div className="mt-auto flex gap-2">
                                    <a
                                        href={p.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 bg-[#a3c2c2] text-[#070a0a] px-3 py-2 rounded-lg hover:bg-[#727ba1] transition"
                                    >
                                        <FaGithub /> Code
                                    </a>
                                    <a
                                        href={p.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 bg-[#727ba1] text-[#e1ebea] px-3 py-2 rounded-lg hover:bg-[#a3c2c2] transition"
                                    >
                                        <FaExternalLinkAlt /> Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrendingProjects;
