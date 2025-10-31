import React, { useEffect, useState } from "react";
import { FaCodeBranch, FaStar, FaBug, FaProjectDiagram } from "react-icons/fa";
import {
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { auth } from "../../firebase/firebase.config"; // ✅ import your Firebase auth

const contributionData = [
    { month: "Jan", commits: 22 },
    { month: "Feb", commits: 35 },
    { month: "Mar", commits: 48 },
    { month: "Apr", commits: 30 },
    { month: "May", commits: 42 },
    { month: "Jun", commits: 55 },
    { month: "Jul", commits: 50 },
    { month: "Aug", commits: 72 },
    { month: "Sep", commits: 65 },
    { month: "Oct", commits: 80 },
];

const recentContributions = [
    { project: "OpenSource Finder", type: "Pull Request", date: "2025-10-02" },
    { project: "TensorFlow Vision", type: "Issue Report", date: "2025-09-28" },
    { project: "React Starter Kit", type: "Feature Commit", date: "2025-09-25" },
    { project: "Game Engine", type: "Bug Fix", date: "2025-09-18" },
];

const Contributions = () => {
    const [user, setUser] = useState(null);

    // ✅ Get current logged-in user
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea] px-8 py-2">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-center mb-12">
                <div className="flex items-center gap-6">
                    <img
                        src={user?.photoURL || "https://i.pravatar.cc/150?img=5"}
                        alt="User Avatar"
                        className="w-20 h-20 rounded-full border-4 border-[#a3c2c2]"
                    />
                    <div>
                        <h1 className="text-3xl font-bold">
                            {user?.displayName || "Anonymous User"}
                        </h1>
                        <p className="text-[#a3c2c2]">Frontend Developer • Contributor</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="mt-6 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard icon={<FaCodeBranch />} label="Commits" value="524" />
                    <StatCard icon={<FaStar />} label="Stars" value="2.3k" />
                    <StatCard icon={<FaBug />} label="Issues" value="76" />
                    <StatCard icon={<FaProjectDiagram />} label="Projects" value="14" />
                </div>
            </header>

            {/* Contribution Graph */}
            <div className="bg-[#435064] border border-[#727ba1] rounded-3xl p-8 mb-12 shadow-xl">
                <h2 className="text-2xl font-bold mb-6 text-[#a3c2c2]">
                    Contributions Over Time
                </h2>

                <div className="w-full h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={contributionData}>
                            <CartesianGrid stroke="#435064" strokeDasharray="3 3" />
                            <XAxis dataKey="month" stroke="#a3c2c2" />
                            <YAxis stroke="#a3c2c2" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#070a0a",
                                    border: "1px solid #727ba1",
                                    color: "#e1ebea",
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="commits"
                                stroke="#a3c2c2"
                                strokeWidth={3}
                                dot={{ r: 5 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Contributions Table */}
            <div className="bg-[#435064] border border-[#727ba1] rounded-3xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold mb-6 text-[#a3c2c2]">
                    Recent Contributions
                </h2>

                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-[#727ba1] text-[#a3c2c2]">
                            <th className="py-3 px-4">Project</th>
                            <th className="py-3 px-4">Type</th>
                            <th className="py-3 px-4">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentContributions.map((item, i) => (
                            <tr
                                key={i}
                                className="hover:bg-[#070a0a]/40 transition border-b border-[#727ba1]/30"
                            >
                                <td className="py-3 px-4 font-medium">{item.project}</td>
                                <td className="py-3 px-4 text-gray-300">{item.type}</td>
                                <td className="py-3 px-4 text-gray-400">{item.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Small stat card
const StatCard = ({ icon, label, value }) => (
    <div className="bg-[#435064] border border-[#727ba1] rounded-2xl p-5 text-center shadow-md hover:scale-105 transition">
        <div className="text-3xl mb-2 text-[#a3c2c2] flex justify-center">
            {icon}
        </div>
        <p className="text-sm text-gray-300">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
    </div>
);

export default Contributions;
