// src/components/Footer.jsx
import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiX } from "react-icons/si"; // X (Twitter) icon

const Footer = () => {
    return (
        <footer
            className="relative mt-20 pt-16 pb-6 px-8 text-[#e1ebea] bg-[#070a0a] overflow-hidden"
        >
            {/* Soft background glow */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute w-[400px] h-[400px] bg-[#a3c2c2] opacity-10 blur-[120px] rounded-full top-0 left-0"></div>
                <div className="absolute w-[350px] h-[350px] bg-[#727ba1] opacity-10 blur-[100px] rounded-full bottom-0 right-0"></div>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                {/* Brand / About */}
                <div>
                    <h2 className="text-2xl font-bold text-[#a3c2c2] tracking-wide">
                        OS Finder
                    </h2>
                    <p className="mt-3 text-gray-400 leading-relaxed">
                        Helping developers discover and contribute to the best open-source projects.
                        <span className="text-[#a3c2c2]"> Empowering collaboration 🚀</span>
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">
                        Quick Links
                    </h3>
                    <ul className="space-y-2 text-gray-300">
                        {[
                            ["Home", "/"],
                            ["Projects", "/projects"],
                            ["Inspiration", "/inspiration"],
                            ["About", "/about"],
                            ["Contact", "/contact"],
                        ].map(([label, link], i) => (
                            <li key={i}>
                                <a
                                    href={link}
                                    className="hover:text-[#a3c2c2] hover:translate-x-1 inline-block transition-all duration-300"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h3 className="text-lg font-semibold text-[#a3c2c2] mb-4">
                        Connect With Us
                    </h3>
                    <div className="flex gap-6 justify-center md:justify-start text-3xl">
                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#a3c2c2] transition-transform transform hover:scale-110"
                        >
                            <FaGithub />
                        </a>
                        <a
                            href="https://x.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#a3c2c2] transition-transform transform hover:scale-110"
                        >
                            <SiX />
                        </a>
                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#a3c2c2] transition-transform transform hover:scale-110"
                        >
                            <FaLinkedin />
                        </a>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="mt-12 border-t border-[#435064] pt-6 text-center text-sm text-gray-400">
                <p>
                    © {new Date().getFullYear()} <span className="text-[#a3c2c2] font-medium">OS Finder</span>.
                    Built with us for the open-source community.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
