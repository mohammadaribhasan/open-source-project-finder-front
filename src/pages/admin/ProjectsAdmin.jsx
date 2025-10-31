// src/admin/ProjectsAdmin.jsx
import React, { useState } from "react";

const demoPending = [
    { id: "p-101", name: "TensorFlow Vision", owner: "alice", submitted: "2025-09-28", desc: "CV models" },
    { id: "p-102", name: "React Starter Kit", owner: "bob", submitted: "2025-09-30", desc: "Boilerplate" },
    { id: "p-103", name: "Authify", owner: "carol", submitted: "2025-10-01", desc: "Auth helpers" },
];

const demoAll = [
    { id: "p-1", name: "Code Snippet Manager", owner: "dave", status: "Active", added: "2024-11-01" },
    { id: "p-2", name: "TensorFlow Vision", owner: "alice", status: "Active", added: "2022-05-01" },
    { id: "p-3", name: "Game Engine", owner: "charlie", status: "Inactive", added: "2023-02-11" },
];

const ProjectsAdmin = () => {
    const [pending, setPending] = useState(demoPending);
    const [all, setAll] = useState(demoAll);
    const [filter, setFilter] = useState("");

    const approve = (id) => {
        const project = pending.find((p) => p.id === id);
        if (!project) return;
        setPending((s) => s.filter((p) => p.id !== id));
        setAll((s) => [{ id: project.id, name: project.name, owner: project.owner, status: "Active", added: new Date().toISOString().split("T")[0] }, ...s]);
    };

    const reject = (id) => setPending((s) => s.filter((p) => p.id !== id));

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Pending */}
            <section className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">Pending Projects ({pending.length})</h3>
                {pending.length === 0 ? (
                    <div className="text-gray-300">No pending projects.</div>
                ) : (
                    <div className="space-y-4">
                        {pending.map((p) => (
                            <div key={p.id} className="bg-[#0f1415] border border-[#2b3436] rounded-lg p-4 flex justify-between items-start">
                                <div>
                                    <div className="font-semibold text-white">{p.name}</div>
                                    <div className="text-sm text-gray-300">{p.desc}</div>
                                    <div className="text-xs text-gray-400">Submitted by {p.owner} • {p.submitted}</div>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => approve(p.id)} className="px-3 py-1 rounded-md bg-[#9fb351] text-[#070a0a]">Approve</button>
                                    <button onClick={() => reject(p.id)} className="px-3 py-1 rounded-md bg-red-600 text-white">Reject</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* All projects with filter */}
            <section className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-[#a3c2c2]">All Projects ({all.length})</h3>
                    <input
                        placeholder="Filter by name or owner..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-3 py-2 rounded-md bg-[#0b1111] border border-[#2b3436] text-sm"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-sm text-gray-400 border-b border-[#2b3436]">
                                <th className="py-2 px-3">Name</th>
                                <th className="py-2 px-3">Maintainer</th>
                                <th className="py-2 px-3">Status</th>
                                <th className="py-2 px-3">Added</th>
                            </tr>
                        </thead>
                        <tbody>
                            {all.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()) || p.owner.toLowerCase().includes(filter.toLowerCase())).map((p) => (
                                <tr key={p.id} className="border-b border-[#1f2628]">
                                    <td className="py-3 px-3 font-medium">{p.name}</td>
                                    <td className="py-3 px-3 text-gray-300">{p.owner}</td>
                                    <td className="py-3 px-3">
                                        <span className={`px-2 py-1 rounded-full text-xs ${p.status === "Active" ? "bg-[#9fb351] text-[#07120a]" : "bg-gray-600 text-gray-100"}`}>
                                            {p.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-3 text-gray-400">{p.added}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default ProjectsAdmin;
