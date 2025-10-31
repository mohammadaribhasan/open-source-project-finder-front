import React from "react";
import {
    FaHandsHelping,
    FaFilter,
    FaGithub,
    FaChartLine,
    FaUsers,
    FaRobot,
} from "react-icons/fa";

const features = [
    {
        title: "Beginner-Friendly",
        desc: "Get started easily with projects labeled 'Good First Issue' and clear documentation.",
        icon: <FaHandsHelping className="text-5xl text-[#a3c2c2] drop-shadow-lg" />,
        detail: "Perfect for newcomers who want to contribute without feeling overwhelmed.",
    },
    {
        title: "Smart Filtering",
        desc: "Filter projects by language, difficulty, tags, and community activity.",
        icon: <FaFilter className="text-5xl text-[#727ba1] drop-shadow-lg" />,
        detail: "Save time by instantly narrowing down projects that fit your skill level.",
    },
    {
        title: "GitHub Integration",
        desc: "Seamlessly connect with GitHub to fork, star, and contribute in one click.",
        icon: <FaGithub className="text-5xl text-[#e1ebea] drop-shadow-lg" />,
        detail: "No need to leave the platform – everything syncs directly with GitHub.",
    },
    {
        title: "Project Insights",
        desc: "See stars, forks, last activity, and contributor stats before joining.",
        icon: <FaChartLine className="text-5xl text-[#a3c2c2] drop-shadow-lg" />,
        detail: "Helps you choose active projects that match your growth goals.",
    },
    {
        title: "Collaborative Community",
        desc: "Join discussions, find mentors, and connect with developers worldwide.",
        icon: <FaUsers className="text-5xl text-[#727ba1] drop-shadow-lg" />,
        detail: "Grow your network while building real-world skills.",
    },
    {
        title: "Personalized Recommendations",
        desc: "Get AI-powered project suggestions based on your skills and past contributions.",
        icon: <FaRobot className="text-5xl text-[#a3c2c2] drop-shadow-lg" />,
        detail: "Never waste time searching — always find the best fit for you.",
    },
];

const FeaturesHighlight = () => {
    return (
        <section
            id="features"
            className="  bg-[#070a0a] text-[#e1ebea]  max-w-7xl mx-auto px-6 py-20  items-center  flex items-center gap-12  overflow-hidden"
        >
            {/* Decorative Background Circles */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute w-72 h-72 bg-[#a3c2c2] rounded-full opacity-20 -top-20 -left-20 animate-pulse-slow"></div>
                <div className="absolute w-64 h-64 bg-[#727ba1] rounded-full opacity-15 bottom-10 right-10 animate-pulse-slow"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Heading */}
                <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-left text-[#a3c2c2]">
                    Why Use OpenSource Finder?
                </h2>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-10 w-full justify-items-center">
                    {features.map((f, i) => (
                        <div
                            key={i}
                            className="relative bg-[#435064] rounded-3xl p-8 shadow-xl border border-[#727ba1] hover:border-[#a3c2c2] transition-transform duration-300 hover:scale-105 cursor-pointer flex flex-col items-center text-center h-full"
                        >
                            {/* Icon */}
                            <div className="mb-5 bg-[#070a0a] p-4 rounded-full shadow-lg">
                                {f.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold mb-3">{f.title}</h3>

                            {/* Short Description */}
                            <p className="text-gray-200 mb-4 text-sm flex-grow">
                                {f.desc}
                            </p>

                            {/* Extra Detail */}
                            <p className="text-gray-400 text-xs italic">{f.detail}</p>

                            {/* Subtle Glow Animation */}
                            <span className="absolute top-0 left-0 w-full h-full rounded-3xl bg-white opacity-5 blur-xl animate-pulse-slow pointer-events-none"></span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesHighlight;
