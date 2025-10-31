import React from "react";
import SecondCard from "../component/SecondCard";

// Dummy inspiration projects
export const inspirationProjects = [
    {
        name: "React Weather App",
        description: "A simple weather app built with React and OpenWeather API.",
        tags: ["react", "api", "weather"],
        stars: 120,
        forks: 30,
        issues: 5,
        logo: "https://cdn-icons-png.flaticon.com/512/1163/1163657.png",
        url: "#",
        demo: "#",
    },
    {
        name: "OpenSource Blog",
        description: "A minimal blog platform for open-source enthusiasts.",
        tags: ["nextjs", "tailwind", "markdown"],
        stars: 95,
        forks: 15,
        issues: 2,
        logo: "https://cdn-icons-png.flaticon.com/512/888/888859.png",
        url: "#",
        demo: "#",
    },
    {
        name: "AI Chatbot",
        description: "An AI chatbot powered by GPT-like models.",
        tags: ["ai", "chatbot", "nodejs"],
        stars: 150,
        forks: 40,
        issues: 10,
        logo: "https://cdn-icons-png.flaticon.com/512/4712/4712027.png",
        url: "#",
        demo: "#",
    },
    {
        name: "Portfolio Template",
        description: "A professional portfolio template for developers.",
        tags: ["html", "css", "javascript"],
        stars: 80,
        forks: 20,
        issues: 3,
        logo: "https://cdn-icons-png.flaticon.com/512/716/716784.png",
        url: "#",
        demo: "#",
    },
    // New dummy projects
    {
        name: "Task Manager App",
        description: "A task manager with drag-and-drop support.",
        tags: ["react", "drag-drop", "productivity"],
        stars: 110,
        forks: 25,
        issues: 4,
        logo: "https://cdn-icons-png.flaticon.com/512/2910/2910760.png",
        url: "#",
        demo: "#",
    },
    {
        name: "Music Player",
        description: "Web-based music player with playlist support.",
        tags: ["javascript", "html", "css"],
        stars: 95,
        forks: 15,
        issues: 2,
        logo: "https://cdn-icons-png.flaticon.com/512/727/727245.png",
        url: "#",
        demo: "#",
    },
    {
        name: "Recipe Finder",
        description: "Search recipes using an API and save favorites.",
        tags: ["react", "api", "food"],
        stars: 130,
        forks: 22,
        issues: 5,
        logo: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
        url: "#",
        demo: "#",
    },
];


const Inspiration = () => {
    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea] pt-24 px-6 md:px-12">
            <h1 className="text-4xl font-bold mb-4 text-[#a3c2c2]">Inspiration</h1>
            <p className="mb-10 text-[#e1ebea] max-w-3xl">
                Explore some exciting open-source projects to get inspired. These
                projects showcase creativity, collaboration, and innovation in the
                developer community.
            </p>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {inspirationProjects.map((project, idx) => (
                    <SecondCard key={idx} project={project} />
                ))}
            </div>
        </div>
    );
};

export default Inspiration;
