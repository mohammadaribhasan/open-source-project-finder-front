// src/components/GoodFirstIssuesSpotlight.jsx
import React from "react";
import { FaCodeBranch, FaExternalLinkAlt } from "react-icons/fa";

const issuesData = [
    {
        id: 1,
        title: "Fix Navbar Responsiveness",
        repo: "frontend-starter",
        language: "JavaScript",
        difficulty: "Beginner",
        url: "https://github.com/example/frontend-starter/issues/32",
    },
    {
        id: 2,
        title: "Add Dark Mode Toggle",
        repo: "openboard",
        language: "React",
        difficulty: "Beginner",
        url: "https://github.com/example/openboard/issues/12",
    },
    {
        id: 3,
        title: "Improve README for Setup Instructions",
        repo: "ml-helper",
        language: "Python",
        difficulty: "Beginner",
        url: "https://github.com/example/ml-helper/issues/54",
    },
    {
        id: 4,
        title: "Fix TypeScript Types in API Calls",
        repo: "project-tracker",
        language: "TypeScript",
        difficulty: "Beginner",
        url: "https://github.com/example/project-tracker/issues/87",
    },
    {
        id: 5,
        title: "Enhance Mobile Layout",
        repo: "portfolio-nextjs",
        language: "Next.js",
        difficulty: "Beginner",
        url: "https://github.com/example/portfolio-nextjs/issues/29",
    },
    {
        id: 6,
        title: "Add Unit Tests for Auth Logic",
        repo: "authify",
        language: "Python",
        difficulty: "Beginner",
        url: "https://github.com/example/authify/issues/73",
    },
];

const GoodFirstIssuesSpotlight = () => {
    return (
        <section className="relative bg-[#070a0a] text-[#e1ebea] px-6 py-20 w-full overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-[#727ba1] rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#a3c2c2] rounded-full blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-left text-[#a3c2c2]">
                    “Good First Issues” Spotlight
                </h2>
                {/* Issues Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {issuesData.map((issue) => (
                        <div
                            key={issue.id}
                            className="group bg-[#1a1f23] border border-[#435064] rounded-2xl p-6 text-left shadow-md hover:shadow-xl hover:border-[#727ba1] transition-all duration-300 hover:-translate-y-1"
                        >
                            <h3 className="text-lg font-semibold text-[#a3c2c2] mb-2 group-hover:text-[#e1ebea]">
                                {issue.title}
                            </h3>
                            <p className="text-gray-400 mb-3 text-sm">{issue.repo}</p>

                            <div className="flex items-center gap-2 mb-4">
                                <span className="inline-block px-3 py-1 text-xs bg-[#727ba1]/20 border border-[#727ba1] rounded-full text-[#a3c2c2]">
                                    {issue.language}
                                </span>
                                <span className="inline-block px-3 py-1 text-xs bg-[#a3c2c2]/10 border border-[#a3c2c2] rounded-full text-[#e1ebea]">
                                    {issue.difficulty}
                                </span>
                            </div>

                            <div className="flex justify-between items-center">
                                <a
                                    href={issue.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm text-[#a3c2c2] hover:text-[#e1ebea] transition"
                                >
                                    <FaExternalLinkAlt /> View Issue
                                </a>
                                <FaCodeBranch className="text-[#727ba1]" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GoodFirstIssuesSpotlight;
