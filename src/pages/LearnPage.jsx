import React from "react";
import { FaSearch, FaCodeBranch, FaRocket } from "react-icons/fa";
import { useNavigate } from "react-router";

const steps = [
    {
        title: "1️⃣ Choose a Project",
        icon: <FaSearch className="text-4xl text-[#a3c2c2]" />,
        description:
            "Find beginner-friendly open-source projects that match your interests or skill level. Use filters like tech stack, issue difficulty, or language.",
        tip: "Tip: Start with 'Good First Issues' to get comfortable quickly!",
    },
    {
        title: "2️⃣ Make Your First Contribution",
        icon: <FaCodeBranch className="text-4xl text-[#9fb351]" />,
        description:
            "Fork the project, create a new branch, fix an issue, and submit a pull request. Learn collaboration the real way!",
        tip: "Tip: Always read the project's CONTRIBUTING.md file first.",
    },
    {
        title: "3️⃣ Share Your Success",
        icon: <FaRocket className="text-4xl text-[#727ba1]" />,
        description:
            "Once your PR is merged, celebrate and share your journey! Inspire others by writing about your experience or mentoring a newcomer.",
        tip: "Tip: Join the community — open source is about teamwork and growth!",
    },
];

const LearnPage = () => {
    const navigate = useNavigate();

    return (
        <section className="relative bg-[#070a0a] text-[#e1ebea] min-h-screen py-24 px-6 flex flex-col items-center overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute w-96 h-96 bg-[#a3c2c2] opacity-20 blur-[120px] rounded-full top-10 left-20"></div>
                <div className="absolute w-80 h-80 bg-[#727ba1] opacity-15 blur-[100px] rounded-full bottom-10 right-20"></div>
            </div>

            {/* Header */}
            <div className="relative z-10 text-center max-w-3xl mb-16">
                <h1 className="text-5xl font-extrabold mb-6 text-[#a3c2c2]">
                    Learn Open Source in 3 Easy Steps
                </h1>
                <p className="text-gray-300 text-lg leading-relaxed">
                    Whether you’re a beginner or an experienced developer, this quick guide will help you
                    make your first meaningful contribution to open source.
                </p>
            </div>

            {/* Steps */}
            <div className="relative z-10 grid md:grid-cols-3 gap-10 w-full max-w-6xl">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className="bg-[#435064] border border-[#727ba1] hover:border-[#a3c2c2] transition-all duration-300 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 text-center flex flex-col items-center"
                    >
                        <div className="mb-5">{step.icon}</div>
                        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                        <p className="text-gray-300 text-sm mb-4">{step.description}</p>
                        <p className="text-[#9fb351] text-xs italic">{step.tip}</p>
                    </div>
                ))}
            </div>

            {/* CTA */}
            <div className="relative z-10 mt-16">
                <button
                    onClick={() => navigate("/projects")}
                    className="bg-[#9fb351] text-[#0f1007] px-8 py-4 rounded-full text-lg font-semibold 
          flex items-center justify-center gap-2 transition-all duration-300 
          hover:bg-[#a3c2c2] hover:scale-105 shadow-[0_0_15px_#9fb35170]"
                >
                    Explore Projects
                </button>
                <p className="text-gray-500 text-sm mt-4 text-center">
                    Ready to contribute? Start exploring open-source projects now.
                </p>
            </div>
        </section>
    );
};

export default LearnPage;
