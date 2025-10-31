import React from "react";

const About = () => {
    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea] pt-24 px-6 md:px-12">
            {/* Header */}
            <header className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-[#a3c2c2] mb-4">
                    About OpenSourceFinder
                </h1>
                <p className="text-[#e1ebea] max-w-3xl mx-auto text-lg">
                    OpenSourceFinder is a platform designed to help developers, beginners,
                    and enthusiasts discover, contribute, and get inspired by open-source
                    projects from around the world.
                </p>
            </header>

            {/* Mission Section */}
            <section className="mb-12">
                <h2 className="text-3xl font-semibold text-[#a3c2c2] mb-4">Our Mission</h2>
                <p className="text-[#e1ebea] text-lg max-w-4xl">
                    Our mission is to make open-source contributions accessible to everyone.
                    We provide curated lists of projects, inspiration, and resources so that
                    beginners and experienced developers can find projects that align with
                    their interests and skills.
                </p>
            </section>

            {/* Features Section */}
            <section className="mb-12">
                <h2 className="text-3xl font-semibold text-[#a3c2c2] mb-6">Key Features</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-2">Project Discovery</h3>
                        <p>Find beginner-friendly and trending open-source projects easily.</p>
                    </div>
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-2">Inspiration</h3>
                        <p>Explore innovative projects to spark your creativity and ideas.</p>
                    </div>
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-2">User-Friendly</h3>
                        <p>Clean, intuitive, and responsive design to enhance user experience.</p>
                    </div>
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-2">Community Focused</h3>
                        <p>Connect with other contributors, learn from experienced developers.</p>
                    </div>
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-2">Responsive Design</h3>
                        <p>Optimized for all devices, ensuring seamless experience anywhere.</p>
                    </div>
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-2">Open Source Community</h3>
                        <p>Promotes collaboration, contribution, and growth in the open-source ecosystem.</p>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="mb-12 text-center">
                <h2 className="text-3xl font-semibold text-[#a3c2c2] mb-6">Our Team</h2>
                <p className="text-[#e1ebea] max-w-3xl mx-auto mb-8">
                    OpenSourceFinder is built and maintained by passionate developers
                    dedicated to creating an inclusive environment for contributors of all skill levels.
                </p>
                <div className="flex flex-wrap justify-center gap-8">
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg w-60 hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-1">Arib</h3>
                        <p>Frontend & UI Designer</p>
                    </div>
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg w-60 hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-1">Team Member 2</h3>
                        <p>Backend & Firebase Integration</p>
                    </div>
                    <div className="bg-[#435064] p-6 rounded-xl shadow-lg w-60 hover:shadow-2xl transition transform hover:scale-105">
                        <h3 className="text-xl font-bold mb-1">Team Member 3</h3>
                        <p>Community & Documentation</p>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="text-center mt-12">
                <p className="text-lg mb-4">
                    Ready to start contributing? Join our community and explore projects today!
                </p>
                <a
                    href="/register"
                    className="px-6 py-3 rounded-lg font-medium bg-[#727ba1] text-[#e1ebea] hover:bg-[#a3c2c2] transition"
                >
                    Get Started
                </a>
            </section>
        </div>
    );
};

export default About;
