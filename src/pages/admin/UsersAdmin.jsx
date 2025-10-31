// src/admin/UsersAdmin.jsx
import React, { useState } from "react";

const demoUsers = [
    { id: "u1", name: "Alice", email: "alice@example.com", role: "Maintainer", projects: 5 },
    { id: "u2", name: "Bob", email: "bob@example.com", role: "Contributor", projects: 2 },
    { id: "u3", name: "Charlie", email: "charlie@example.com", role: "Admin", projects: 12 },
];

const UsersAdmin = () => {
    const [users, setUsers] = useState(demoUsers);

    const changeRole = (id, role) => {
        setUsers((s) => s.map((u) => (u.id === id ? { ...u, role } : u)));
    };

    const suspend = (id) => {
        setUsers((s) => s.filter((u) => u.id !== id));
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <section className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">Users ({users.length})</h3>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="text-gray-400 text-sm">
                            <tr>
                                <th className="py-2 px-3">Name</th>
                                <th className="py-2 px-3">Email</th>
                                <th className="py-2 px-3">Role</th>
                                <th className="py-2 px-3">Projects</th>
                                <th className="py-2 px-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u.id} className="border-b border-[#1f2628]">
                                    <td className="py-3 px-3 font-medium">{u.name}</td>
                                    <td className="py-3 px-3 text-gray-300">{u.email}</td>
                                    <td className="py-3 px-3">
                                        <select value={u.role} onChange={(e) => changeRole(u.id, e.target.value)} className="bg-[#0b1111] border border-[#2b3436] px-2 py-1 rounded-md text-sm">
                                            <option>Contributor</option>
                                            <option>Maintainer</option>
                                            <option>Admin</option>
                                        </select>
                                    </td>
                                    <td className="py-3 px-3 text-gray-300">{u.projects}</td>
                                    <td className="py-3 px-3">
                                        <button onClick={() => suspend(u.id)} className="px-3 py-1 rounded-md bg-red-600 text-white">Suspend</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Reports placeholder */}
            <section className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">Reports & Feedback</h3>
                <p className="text-gray-300">No reports at the moment — this area will list user flags, spam reports, and feedback messages.</p>
            </section>
        </div>
    );
};

export default UsersAdmin;
