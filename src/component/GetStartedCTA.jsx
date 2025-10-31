import React from "react";
import { useNavigate } from "react-router";
import { FaGraduationCap, FaArrowRight } from "react-icons/fa";

const GetStartedCTA = () => {
    const navigate = useNavigate();

    return (
        <section
            className="relative bg-[#070a0a] text-[#e1ebea] py-24 px-6 overflow-hidden flex flex-col items-center justify-center"
        >
            {/* Decorative Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute w-96 h-96 bg-[#a3c2c2] opacity-20 blur-[120px] rounded-full top-0 left-1/4"></div>
                <div className="absolute w-80 h-80 bg-[#727ba1] opacity-20 blur-[100px] rounded-full bottom-0 right-1/4"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center max-w-2xl">
                <FaGraduationCap className="text-5xl mx-auto mb-6 text-[#9fb351]" />
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#a3c2c2]">
                    New to Open Source?
                </h2>
                <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                    Don’t worry — we’ll guide you step-by-step.
                    Learn how to make your first contribution, explore beginner-friendly issues,
                    and grow your skills with real projects.
                </p>

                {/* CTA Button */}
                <button
                    onClick={() => navigate("/learn")}
                    className="group bg-[#9fb351] text-[#0f1007] px-8 py-4 rounded-full text-lg font-semibold 
          flex items-center justify-center gap-2 mx-auto transition-all duration-300 
          hover:bg-[#a3c2c2] hover:scale-105 shadow-[0_0_15px_#9fb35170]"
                >
                    Start in 3 Simple Steps
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Small Text */}
                <p className="text-gray-500 text-sm mt-6">
                    Learn the basics of open source — contribution, collaboration, and growth.
                </p>
            </div>
        </section>
    );
};

export default GetStartedCTA;
