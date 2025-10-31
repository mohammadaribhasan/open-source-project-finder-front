import React, { useState } from "react";
import { FaPaperPlane, FaEnvelopeOpenText } from "react-icons/fa";

const NewsletterFooter = () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubmitted(true);
        setEmail("");
    };

    return (
        <div
            className="relative bg-[#070a0a] text-[#e1ebea] pt-20 px-6 flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Glow Effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute w-[400px] h-[400px] bg-[#727ba1] opacity-20 blur-[120px] rounded-full top-10 left-10"></div>
                <div className="absolute w-[350px] h-[350px] bg-[#a3c2c2] opacity-15 blur-[100px] rounded-full bottom-10 right-10"></div>
            </div>

            {/* Icon and Heading */}
            <FaEnvelopeOpenText className="text-6xl text-[#a3c2c2] mb-6 animate-pulse" />
            <h2 className="text-4xl font-extrabold mb-4 text-[#a3c2c2]">Stay in the Loop</h2>
            <p className="text-gray-300 text-lg max-w-xl text-center mb-10">
                Subscribe to our <span className="text-[#a3c2c2] font-medium">Weekly OSS Digest</span> —
                get updates on trending projects, community highlights, and open-source news.
            </p>

            {/* Newsletter Form */}
            {!submitted ? (
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row items-center gap-4 bg-[#435064] border border-[#727ba1] p-4 rounded-2xl shadow-lg w-full max-w-lg"
                >
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="flex-1 px-4 py-3 rounded-xl bg-[#070a0a] text-[#e1ebea] border border-[#727ba1] focus:outline-none focus:ring-2 focus:ring-[#a3c2c2]"
                    />
                    <button
                        type="submit"
                        className="flex items-center gap-2 bg-[#a3c2c2] text-[#070a0a] font-semibold px-6 py-3 rounded-xl hover:bg-[#727ba1] hover:text-[#e1ebea] transition-all"
                    >
                        <FaPaperPlane /> Subscribe
                    </button>
                </form>
            ) : (
                <div className="text-center mt-4 text-[#a3c2c2] font-medium">
                    🎉 You’re subscribed! Check your inbox for the latest updates.
                </div>
            )}
        </div>
    );
};

export default NewsletterFooter;
