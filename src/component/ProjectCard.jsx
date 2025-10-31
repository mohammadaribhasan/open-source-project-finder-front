import React from "react";
import { FaStar, FaCodeBranch, FaBug, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project }) => {
    return (
        <div className="bg-[#435064] rounded-xl shadow-md border border-[#727ba1] hover:shadow-xl transition-all duration-300 flex flex-col">
            {/* Project Logo */}
            <div className="flex justify-center items-center bg-[#070a0a] p-4 rounded-t-xl">
                <img
                    src={project.logo}
                    alt={project.name}
                    className="h-16 w-16 object-contain"
                />
            </div>

            {/* Project Info */}
            <div className="p-4 flex flex-col flex-grow text-[#e1ebea]">
                <h3 className="text-lg font-semibold mb-2 text-[#a3c2c2]">{project.name}</h3>
                <p className="text-[#e1ebea] text-sm mb-3">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className="px-2 py-1 bg-[#727ba1] text-[#070a0a] text-xs rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Stats */}
                <div className="flex justify-between text-sm mb-3">
                    <span className="flex items-center gap-1 text-yellow-400">
                        <FaStar /> {project.stars}
                    </span>
                    <span className="flex items-center gap-1 text-green-400">
                        <FaCodeBranch /> {project.forks}
                    </span>
                    <span className="flex items-center gap-1 text-red-400">
                        <FaBug /> {project.issues}
                    </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-auto flex gap-2">
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-[#a3c2c2] text-[#070a0a] px-3 py-2 rounded-lg hover:bg-[#727ba1] transition"
                    >
                        <FaGithub /> Code
                    </a>
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-[#727ba1] text-[#e1ebea] px-3 py-2 rounded-lg hover:bg-[#a3c2c2] transition"
                    >
                        <FaExternalLinkAlt /> Demo
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
