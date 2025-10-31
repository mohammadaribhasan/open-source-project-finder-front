// src/admin/Overview.jsx
import React, { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
} from "recharts";

const fakeKPIs = {
    totalProjects: 1240,
    totalUsers: 875,
    newProjectsLast30: 48,
    resolvedIssuesLast30: 356,
    dau: 420,
    mau: 2900,
};

const visitsData = [
    { day: "Mon", home: 1200, project: 800 },
    { day: "Tue", home: 1400, project: 900 },
    { day: "Wed", home: 1800, project: 1300 },
    { day: "Thu", home: 1500, project: 1000 },
    { day: "Fri", home: 2000, project: 1500 },
    { day: "Sat", home: 900, project: 600 },
    { day: "Sun", home: 700, project: 400 },
];

const Overview = () => {
    const [kpis, setKpis] = useState({
        totalProjects: 0,
        totalUsers: 0,
        newProjectsLast30: 0,
        resolvedIssuesLast30: 0,
        dau: 0,
        mau: 0,
    });

    useEffect(() => {
        // animate count up demo
        const duration = 800;
        const steps = 40;
        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            setKpis({
                totalProjects: Math.floor(fakeKPIs.totalProjects * progress),
                totalUsers: Math.floor(fakeKPIs.totalUsers * progress),
                newProjectsLast30: Math.floor(fakeKPIs.newProjectsLast30 * progress),
                resolvedIssuesLast30: Math.floor(fakeKPIs.resolvedIssuesLast30 * progress),
                dau: Math.floor(fakeKPIs.dau * progress),
                mau: Math.floor(fakeKPIs.mau * progress),
            });
            if (step === steps) clearInterval(timer);
        }, duration / steps);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* KPI Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <KPITile title="Total Projects" value={kpis.totalProjects} color="#a3c2c2" />
                <KPITile title="Registered Users" value={kpis.totalUsers} color="#727ba1" />
                <KPITile title="Resolved Issues (30d)" value={kpis.resolvedIssuesLast30} color="#9fb351" />
                <KPITile title="New Projects (30d)" value={kpis.newProjectsLast30} color="#a3c2c2" />
                <KPITile title="DAU" value={kpis.dau} color="#727ba1" />
                <KPITile title="MAU" value={kpis.mau} color="#9fb351" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <section className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">Weekly Visits</h3>
                    <div style={{ height: 260 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={visitsData}>
                                <CartesianGrid stroke="#2f3a3c" />
                                <XAxis dataKey="day" stroke="#a3c2c2" />
                                <YAxis stroke="#a3c2c2" />
                                <Tooltip contentStyle={{ backgroundColor: "#070a0a", border: "1px solid #2f3a3c", color: "#e1ebea" }} />
                                <Line type="monotone" dataKey="home" stroke="#a3c2c2" strokeWidth={2} dot={{ r: 3 }} />
                                <Line type="monotone" dataKey="project" stroke="#727ba1" strokeWidth={2} dot={{ r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                <section className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">Top Search Queries (sample)</h3>
                    <div style={{ height: 260 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                { query: "react", count: 420 },
                                { query: "python", count: 380 },
                                { query: "tensorflow", count: 200 },
                                { query: "good first issue", count: 320 },
                                { query: "tailwind", count: 160 },
                            ]}>
                                <CartesianGrid stroke="#2f3a3c" />
                                <XAxis dataKey="query" stroke="#a3c2c2" />
                                <YAxis stroke="#a3c2c2" />
                                <Tooltip contentStyle={{ backgroundColor: "#070a0a", border: "1px solid #2f3a3c", color: "#e1ebea" }} />
                                <Bar dataKey="count" fill="#a3c2c2" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            </div>
        </div>
    );
};

const KPITile = ({ title, value, color = "#a3c2c2" }) => (
    <div className="bg-[#0f1415] border border-[#2b3436] rounded-xl p-6 shadow-md flex items-center justify-between">
        <div>
            <div className="text-sm text-gray-300">{title}</div>
            <div className="text-2xl font-bold" style={{ color }}>{value.toLocaleString()}</div>
        </div>
        <div className="text-gray-400 text-xs">↗︎</div>
    </div>
);

export default Overview;
