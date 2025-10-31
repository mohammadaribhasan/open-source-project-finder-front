import React from "react";
import { useNavigate } from "react-router";
import { FaStar, FaCodeBranch, FaBug, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const SecondCard = ({ project }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        // Navigate to details page with project id or slug
        navigate(`/projects/${project.id}`);
    };

    return (
        <div
            onClick={handleClick}
            className="relative flex flex-col bg-gradient-to-br from-[#435064] to-[#727ba1] p-6 mt-4 rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
        >
            {/* Logo */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#070a0a] p-2 rounded-full border-2 border-[#a3c2c2]">
                <img
                    src={project.logo}
                    alt={project.name}
                    className="h-12 w-12 object-contain"
                />
            </div>

            {/* Info */}
            <div className="mt-8 flex flex-col flex-grow text-center">
                <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                <p className="text-gray-200 mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                        <span
                            key={i}
                            className="px-2 py-1 bg-[#a3c2c2] text-[#070a0a] text-xs rounded-full font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Stats */}
                <div className="flex justify-center gap-6 text-gray-200 mb-4">
                    <span>⭐ {project.stars}</span>
                    <span>🍴 {project.forks}</span>
                    <span>🐛 {project.issues}</span>
                </div>

                {/* Buttons */}
                <div className="mt-auto flex gap-2">
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-[#a3c2c2] text-[#070a0a] px-3 py-2 rounded-lg hover:bg-[#727ba1] transition"
                        onClick={(e) => e.stopPropagation()} // prevent navigating to details page
                    >
                        <FaGithub /> Code
                    </a>
                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 bg-[#727ba1] text-[#e1ebea] px-3 py-2 rounded-lg hover:bg-[#a3c2c2] transition"
                            onClick={(e) => e.stopPropagation()} // prevent navigating to details page
                        >
                            <FaExternalLinkAlt /> Demo
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SecondCard;
