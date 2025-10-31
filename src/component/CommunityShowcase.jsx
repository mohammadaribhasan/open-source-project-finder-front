import React, { useEffect, useState } from "react";
import { FaGithub, FaCodeBranch, FaStar } from "react-icons/fa";

const members = [
    {
        name: "Alice Johnson",
        contribution: "Contributed 10+ Pull Requests",
        role: "Frontend Developer",
        avatar: "https://i.pravatar.cc/150?img=1",
        highlights: ["Improved React UI", "Fixed major bugs", "Docs Enhancement"],
    },
    {
        name: "Charlie Kim",
        contribution: "50+ Code Reviews",
        role: "Backend Specialist",
        avatar: "https://i.pravatar.cc/150?img=3",
        highlights: ["Database scaling", "CI/CD pipelines", "Security patches"],
    },
    {
        name: "Diana Smith",
        contribution: "100+ GitHub Stars",
        role: "Open Source Evangelist",
        avatar: "https://i.pravatar.cc/150?img=4",
        highlights: ["Community building", "Workshops", "Docs writing"],
    },
];

// Custom hook to handle scroll animation
const useScrollAnimation = () => {
    const [visibleItems, setVisibleItems] = useState([]);

    useEffect(() => {
        const handleScroll = () => {
            const elements = document.querySelectorAll(".slide-item");
            const scrollTop = window.scrollY;
            const windowHeight = window.innerHeight;

            elements.forEach((el, index) => {
                const offsetTop = el.getBoundingClientRect().top + scrollTop;
                if (scrollTop + windowHeight - 100 > offsetTop) {
                    setVisibleItems((prev) => [...new Set([...prev, index])]);
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return visibleItems;
};

const CommunityShowcase = () => {
    const visibleItems = useScrollAnimation();

    return (
        <section
            id="community"
            className=" bg-[#070a0a] text-[#e1ebea] max-w-7xl mx-auto px-6 py-20  items-center overflow-hidden"
        >
            {/* Decorative Background Circles */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute w-72 h-72 bg-[#a3c2c2] rounded-full opacity-20 -top-20 -left-20 animate-pulse-slow"></div>
                <div className="absolute w-64 h-64 bg-[#727ba1] rounded-full opacity-15 bottom-10 right-10 animate-pulse-slow"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
                {/* Section Heading */}
                <h2 className="text-4xl md:text-5xl font-extrabold mb-16 text-left w-full slide-item text-[#a3c2c2]"

                >
                    Community Highlights
                </h2>

                {/* Members Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full justify-items-center">
                    {members.map((m, i) => (
                        <div
                            key={i}
                            className={`relative group p-8 rounded-3xl bg-[#435064] shadow-xl border border-[#727ba1] hover:border-[#a3c2c2] transition-all duration-500 hover:scale-105 flex flex-col items-center text-center min-h-[420px] w-full slide-item`}
                            style={{
                                opacity: visibleItems.includes(i + 1) ? 1 : 0,
                                transform: visibleItems.includes(i + 1) ? "translateY(0)" : "translateY(40px)",
                                transitionDelay: `${i * 150}ms`,
                                transitionProperty: "opacity, transform",
                                transitionDuration: "700ms",
                                transitionTimingFunction: "ease-out",
                            }}
                        >
                            {/* Avatar */}
                            <div className="relative mb-4">
                                <img
                                    src={m.avatar}
                                    alt={m.name}
                                    className="w-24 h-24 rounded-full border-4 border-[#a3c2c2] shadow-lg z-10 relative"
                                />
                                <div className="absolute inset-0 rounded-full bg-[#a3c2c2] opacity-20 blur-2xl scale-90 group-hover:scale-105 transition-transform duration-500"></div>
                            </div>

                            <h3 className="text-2xl font-bold">{m.name}</h3>
                            <p className="text-[#a3c2c2] text-sm">{m.role}</p>
                            <p className="mt-2 text-gray-300 italic">{m.contribution}</p>

                            <ul className="mt-4 text-gray-200 text-sm space-y-2 flex-grow">
                                {m.highlights.map((h, j) => (
                                    <li key={j} className="flex items-center justify-center gap-2">
                                        <FaCodeBranch className="text-[#727ba1]" /> {h}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex gap-6 mt-6 text-gray-200 text-sm">
                                <span className="flex items-center gap-1">
                                    <FaGithub /> GitHub
                                </span>
                                <span className="flex items-center gap-1">
                                    <FaStar className="text-[#a3c2c2]" /> Stars
                                </span>
                            </div>

                            <div className="absolute inset-0 rounded-3xl bg-white/5 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CommunityShowcase;
