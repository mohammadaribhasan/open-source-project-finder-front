import React, { useState } from "react";
import projectsData from "../data/ProjectsList"; // Your Projects.jsx array
import SecondCard from "../component/SecondCard";

const Projects = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [difficulty, setDifficulty] = useState("All");
    const [sortBy, setSortBy] = useState("New");

    // Filter and sort projects
    const filteredProjects = projectsData
        .filter((project) => {
            const matchesTitle = project.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesDifficulty = difficulty === "All" || project.difficulty === difficulty;
            return matchesTitle && matchesDifficulty;
        })
        .sort((a, b) => {
            if (sortBy === "New") return new Date(b.createdAt) - new Date(a.createdAt);
            if (sortBy === "Old") return new Date(a.createdAt) - new Date(b.createdAt);
            if (sortBy === "Top") return b.stars - a.stars;
            return 0;
        });

    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea] pt-24 px-6 md:px-12">
            <header className="mb-8">
                <h1 className="text-4xl font-bold text-[#a3c2c2] mb-2">Projects</h1>
                <p className="text-[#e1ebea] text-lg">Find your next open-source contribution!</p>
            </header>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                {/* Search by title */}
                <input
                    type="text"
                    placeholder="Search by project title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-4 py-2 rounded-lg bg-[#435064] text-[#e1ebea] border border-[#727ba1] focus:outline-none focus:border-[#a3c2c2] transition"
                />

                {/* Difficulty filter */}
                <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="px-4 py-2 rounded-lg bg-[#435064] text-[#e1ebea] border border-[#727ba1] focus:outline-none focus:border-[#a3c2c2] transition"
                >
                    <option value="All">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Learner">Learner</option>
                    <option value="Pro">Pro</option>
                    <option value="Hard">Hard</option>
                </select>

                {/* Sort options */}
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 rounded-lg bg-[#435064] text-[#e1ebea] border border-[#727ba1] focus:outline-none focus:border-[#a3c2c2] transition"
                >
                    <option value="New">New First</option>
                    <option value="Old">Old First</option>
                    <option value="Top">Top Stars</option>
                </select>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <SecondCard key={project.id} project={project} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-[#727ba1] mt-12">No projects found.</p>
            )}
        </div>
    );
};

export default Projects;
