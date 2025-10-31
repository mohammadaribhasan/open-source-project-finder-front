import React, { useEffect, useState } from "react";
import { FaProjectDiagram, FaUsers, FaBug } from "react-icons/fa";

const ContributionStats = () => {
    const [stats, setStats] = useState({
        projects: 0,
        contributors: 0,
        issues: 0,
    });

    // Animated counting effect
    useEffect(() => {
        const target = { projects: 1240, contributors: 875, issues: 356 };
        const duration = 1500;
        const steps = 60;
        let current = { projects: 0, contributors: 0, issues: 0 };
        let count = 0;

        const timer = setInterval(() => {
            count++;
            const progress = count / steps;
            setStats({
                projects: Math.floor(target.projects * progress),
                contributors: Math.floor(target.contributors * progress),
                issues: Math.floor(target.issues * progress),
            });

            if (count === steps) clearInterval(timer);
        }, duration / steps);
    }, []);

    const statCards = [
        {
            title: "Total Projects Indexed",
            icon: <FaProjectDiagram className="text-[#a3c2c2] text-5xl" />,
            value: stats.projects.toLocaleString(),
            color: "#a3c2c2",
        },
        {
            title: "Registered Contributors",
            icon: <FaUsers className="text-[#727ba1] text-5xl" />,
            value: stats.contributors.toLocaleString(),
            color: "#727ba1",
        },
        {
            title: "Issues Solved (Last Month)",
            icon: <FaBug className="text-[#a3c2c2] text-5xl" />,
            value: stats.issues.toLocaleString(),
            color: "#a3c2c2",
        },
    ];

    return (
        <section className="relative bg-[#070a0a] text-[#e1ebea] py-20 px-6 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-[#727ba1] rounded-full opacity-20 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#a3c2c2] rounded-full opacity-20 blur-3xl translate-x-1/3 translate-y-1/3"></div>

            <div className="relative z-10 max-w-6xl mx-auto text-center">
                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-left text-[#a3c2c2]">
                    Contribution Stats at a Glance
                </h2>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 justify-items-center">
                    {statCards.map((stat, i) => (
                        <div
                            key={i}
                            className="group w-72 h-56 bg-[#1a1f23] border border-[#435064] rounded-3xl shadow-lg flex flex-col items-center justify-center hover:scale-105 hover:border-[#a3c2c2] transition-all duration-300"
                        >
                            <div className="mb-3">{stat.icon}</div>
                            <h3
                                className="text-4xl font-bold mb-2"
                                style={{ color: stat.color }}
                            >
                                {stat.value}
                            </h3>
                            <p className="text-gray-300 text-sm uppercase tracking-wide">
                                {stat.title}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ContributionStats;
