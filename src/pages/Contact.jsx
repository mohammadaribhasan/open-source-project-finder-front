import React from "react";

const Contact = () => {
    return (
        <div className="min-h-screen relative bg-[#070a0a] text-[#e1ebea] pt-24 px-6 md:px-12 overflow-hidden">
            {/* Background floating shapes */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-[#a3c2c2] opacity-10 rounded-full animate-ping-slow"></div>
            <div className="absolute bottom-10 right-10 w-56 h-56 bg-[#727ba1] opacity-20 rounded-full animate-ping-slow"></div>

            <header className="text-center mb-12 z-10 relative">
                <h1 className="text-4xl md:text-5xl font-bold text-[#a3c2c2] mb-4">
                    Contact Us
                </h1>
                <p className="text-[#e1ebea] max-w-3xl mx-auto text-lg">
                    Have questions, suggestions, or want to contribute? Reach out to us!
                </p>
            </header>

            <form className="max-w-3xl mx-auto flex flex-col gap-6 z-10 relative">
                {/* Input Styles */}
                {["Name", "Email", "Message"].map((label, idx) => (
                    <div key={idx} className="relative group">
                        {label !== "Message" ? (
                            <input
                                type={label === "Email" ? "email" : "text"}
                                id={label.toLowerCase()}
                                className="peer w-full px-4 py-3 rounded-lg bg-[#435064] text-[#e1ebea] border-2 border-transparent focus:border-[#a3c2c2] outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                                placeholder=" "
                            />
                        ) : (
                            <textarea
                                id="message"
                                rows="5"
                                className="peer w-full px-4 py-3 rounded-lg bg-[#435064] text-[#e1ebea] border-2 border-transparent focus:border-[#a3c2c2] outline-none transition-all duration-300 shadow-sm hover:shadow-md resize-none"
                                placeholder=" "
                            ></textarea>
                        )}
                        <label
                            htmlFor={label.toLowerCase()}
                            className="absolute left-4 top-3 text-[#727ba1] text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-[#727ba1] peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-[#a3c2c2] peer-focus:text-xs"
                        >
                            {label}
                        </label>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#a3c2c2] group-hover:w-full transition-all duration-300"></span>
                    </div>
                ))}

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-[#727ba1] to-[#a3c2c2] text-[#070a0a] font-medium rounded-lg hover:from-[#a3c2c2] hover:to-[#727ba1] transition transform hover:scale-105 shadow-lg"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
};

export default Contact;
