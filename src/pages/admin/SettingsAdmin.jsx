// src/admin/SettingsAdmin.jsx
import React from "react";

const SettingsAdmin = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <section className="bg-[#435064] border border-[#727ba1] rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">System Settings</h3>
                <p className="text-gray-300">Manage API keys, integrations, navigation, and logs.</p>

                <div className="grid md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-[#0f1415] p-4 rounded-lg border border-[#2b3436]">
                        <h4 className="font-semibold mb-2">Integrations</h4>
                        <p className="text-sm text-gray-400">Configure GitHub/GitLab API keys and connection status.</p>
                        <div className="mt-3 flex gap-2">
                            <button className="px-3 py-2 rounded-md bg-[#a3c2c2] text-[#070a0a]">Edit Keys</button>
                            <button className="px-3 py-2 rounded-md bg-[#727ba1]">Test Connection</button>
                        </div>
                    </div>

                    <div className="bg-[#0f1415] p-4 rounded-lg border border-[#2b3436]">
                        <h4 className="font-semibold mb-2">Newsletter</h4>
                        <p className="text-sm text-gray-400">View or export subscriber list for the Weekly OSS Digest.</p>
                        <div className="mt-3">
                            <button className="px-3 py-2 rounded-md bg-[#a3c2c2] text-[#070a0a]">Download CSV</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SettingsAdmin;
