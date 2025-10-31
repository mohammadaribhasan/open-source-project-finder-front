import React from "react";
import { FaProjectDiagram, FaUsers, FaStar, FaChartLine } from "react-icons/fa";

const Overview = () => {
    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea] px-8 py-2">
            {/* Header */}
            <header className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight">
                    Dashboard Overview
                </h1>
            </header>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                <div className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6 shadow-lg hover:scale-105 transition">
                    <FaProjectDiagram className="text-4xl mb-3 text-[#a3c2c2]" />
                    <h3 className="text-xl font-bold">Active Projects</h3>
                    <p className="text-3xl font-extrabold mt-2 text-[#a3c2c2]">12</p>
                </div>

                <div className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6 shadow-lg hover:scale-105 transition">
                    <FaUsers className="text-4xl mb-3 text-[#727ba1]" />
                    <h3 className="text-xl font-bold">Contributors</h3>
                    <p className="text-3xl font-extrabold mt-2 text-[#a3c2c2]">48</p>
                </div>

                <div className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6 shadow-lg hover:scale-105 transition">
                    <FaStar className="text-4xl mb-3 text-yellow-400" />
                    <h3 className="text-xl font-bold">Total Stars</h3>
                    <p className="text-3xl font-extrabold mt-2 text-[#a3c2c2]">2.3k</p>
                </div>

                <div className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6 shadow-lg hover:scale-105 transition">
                    <FaChartLine className="text-4xl mb-3 text-green-400" />
                    <h3 className="text-xl font-bold">Growth Rate</h3>
                    <p className="text-3xl font-extrabold mt-2 text-[#a3c2c2]">+14%</p>
                </div>
            </div>

            {/* Project Activity Section */}
            <div className="bg-[#435064] border border-[#727ba1] rounded-3xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold mb-6 text-[#a3c2c2]">
                    Recent Project Activity
                </h2>

                <div className="space-y-6">
                    {[
                        { project: "React Starter Kit", desc: "New issue opened by @Arib", time: "5 mins ago" },
                        { project: "ML Toolkit", desc: "Pull request merged by @Charlie", time: "1 hr ago" },
                        { project: "Game Engine", desc: "Starred by @Diana", time: "2 hrs ago" },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="flex justify-between items-center bg-[#070a0a] rounded-2xl p-5 border border-[#727ba1] hover:border-[#a3c2c2] transition"
                        >
                            <div>
                                <h3 className="font-semibold text-lg">{item.project}</h3>
                                <p className="text-gray-300 text-sm">{item.desc}</p>
                            </div>
                            <span className="text-xs text-gray-400">{item.time}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Overview;
