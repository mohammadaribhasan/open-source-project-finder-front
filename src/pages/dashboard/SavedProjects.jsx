import React, { useEffect, useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaTrashAlt, FaFolderOpen } from "react-icons/fa";
import { auth } from "../../firebase/firebase.config";

const SavedProjects = () => {
    const [user, setUser] = useState(null);
    const [savedProjects, setSavedProjects] = useState([]);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
            // 🧠 Demo data: In a real app, fetch from Firestore or localStorage
            if (currentUser) {
                const demoSaved = [
                    {
                        id: 1,
                        name: "TensorFlow Vision",
                        description:
                            "Computer vision models collection implemented in TensorFlow and Keras.",
                        logo: "https://raw.githubusercontent.com/github/explore/main/topics/tensorflow/tensorflow.png",
                        url: "https://github.com/someone/tf-vision",
                        demo: "https://tfvision.dev",
                        tags: ["TensorFlow", "AI", "Deep Learning"],
                    },
                    {
                        id: 2,
                        name: "React Starter Kit",
                        description:
                            "A modern React boilerplate with routing, state management, and TailwindCSS.",
                        logo: "https://raw.githubusercontent.com/github/explore/main/topics/react/react.png",
                        url: "https://github.com/react-boilerplate/react-boilerplate",
                        demo: "https://reactstarter.dev",
                        tags: ["React", "Tailwind", "Vite"],
                    },
                ];
                setSavedProjects(demoSaved);
            }
        });

        return () => unsubscribe();
    }, []);

    const handleRemove = (id) => {
        setSavedProjects(savedProjects.filter((p) => p.id !== id));
    };

    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea] px-8 py-16">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-center mb-12">
                <div className="flex items-center gap-6">
                    <img
                        src={user?.photoURL || "https://i.pravatar.cc/150?img=10"}
                        alt="User Avatar"
                        className="w-20 h-20 rounded-full border-4 border-[#a3c2c2]"
                    />
                    <div>
                        <h1 className="text-3xl font-bold">
                            {user?.displayName || "Guest User"}
                        </h1>
                        <p className="text-[#a3c2c2]">Your Saved Projects</p>
                    </div>
                </div>
            </header>

            {/* Empty State */}
            {savedProjects.length === 0 ? (
                <div className="flex flex-col items-center justify-center mt-20 text-center">
                    <FaFolderOpen className="text-6xl text-[#727ba1] mb-4" />
                    <h2 className="text-2xl font-bold mb-2">No Saved Projects</h2>
                    <p className="text-gray-400">
                        Start exploring and save your favorite projects!
                    </p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {savedProjects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6 flex flex-col shadow-xl hover:shadow-2xl hover:border-[#a3c2c2] transition-all duration-300"
                        >
                            <div className="flex justify-center mb-4">
                                <img
                                    src={project.logo}
                                    alt={project.name}
                                    className="w-20 h-20 object-contain"
                                />
                            </div>

                            <h3 className="text-xl font-bold text-center mb-2">
                                {project.name}
                            </h3>
                            <p className="text-gray-300 text-sm text-center mb-4">
                                {project.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap justify-center gap-2 mb-6">
                                {project.tags.map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className="bg-[#727ba1] text-[#070a0a] text-xs font-semibold px-3 py-1 rounded-full"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            {/* Buttons */}
                            <div className="mt-auto flex gap-3 justify-center">
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-[#a3c2c2] text-[#070a0a] px-3 py-2 rounded-lg hover:bg-[#727ba1] transition"
                                >
                                    <FaGithub /> Code
                                </a>
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-[#727ba1] text-[#e1ebea] px-3 py-2 rounded-lg hover:bg-[#a3c2c2] transition"
                                >
                                    <FaExternalLinkAlt /> Demo
                                </a>
                                <button
                                    onClick={() => handleRemove(project.id)}
                                    className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition"
                                >
                                    <FaTrashAlt /> Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SavedProjects;
