import React from "react";
import { FaUsersCog, FaUpload } from "react-icons/fa";
import { useNavigate } from "react-router";

const MaintainerCTA = () => {
    const navigate = useNavigate();

    return (
        <section className="relative py-24 bg-[#070a0a] text-[#e1ebea] px-6 overflow-hidden flex flex-col items-center text-center">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute w-[400px] h-[400px] bg-[#727ba1] opacity-20 blur-[120px] rounded-full top-10 left-10"></div>
                <div className="absolute w-[350px] h-[350px] bg-[#a3c2c2] opacity-15 blur-[100px] rounded-full bottom-10 right-10"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center space-y-10">
                {/* Icon and Title */}
                <FaUsersCog className="text-6xl text-[#a3c2c2] animate-pulse" />
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#a3c2c2]">
                    Are You an Open Source Maintainer?
                </h2>

                {/* Description */}
                <p className="text-gray-300 text-lg max-w-3xl leading-relaxed">
                    Join our growing developer ecosystem and showcase your open-source projects.
                    List your repositories, attract skilled contributors, and make collaboration easier than ever!
                </p>

                {/* Call to Action Box */}
                <div className="bg-[#435064] border border-[#727ba1] hover:border-[#a3c2c2] transition-all duration-300 p-10 rounded-3xl shadow-lg max-w-3xl w-full flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-left">
                        <h3 className="text-2xl font-semibold text-[#a3c2c2] mb-2">
                            List Your Project Today
                        </h3>
                        <p className="text-gray-300 text-sm">
                            Connect with passionate developers and get meaningful contributions for your OSS projects.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/dashboard/add-project")}
                        className="flex items-center gap-2 bg-[#a3c2c2] text-[#070a0a] font-semibold px-6 py-3 rounded-xl hover:bg-[#727ba1] hover:text-[#e1ebea] transition-all"
                    >
                        <FaUpload /> Add Your Project
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MaintainerCTA;
