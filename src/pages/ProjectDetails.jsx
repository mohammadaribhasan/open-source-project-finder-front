import React from "react";
import { useParams, useNavigate } from "react-router";
import { FaStar, FaCodeBranch, FaBug, FaGithub, FaExternalLinkAlt, FaUser, FaBook } from "react-icons/fa";

// Example: projects list imported
import projects from "../data/ProjectsList"; // Make sure to have your project array here

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find project by id
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-screen text-[#e1ebea]" style={{ backgroundColor: "#070a0a" }}>
        <h1 className="text-2xl font-bold">Project Not Found</h1>
        <button
          onClick={() => navigate("/projects")}
          className="ml-4 px-4 py-2 bg-[#727ba1] rounded hover:bg-[#a3c2c2] transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 mt-6" style={{ backgroundColor: "#070a0a", color: "#e1ebea" }}>
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
        <img
          src={project.logo}
          alt={project.name}
          className="h-32 w-32 object-contain rounded-xl border-2 border-[#a3c2c2]"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
          <p className="text-gray-300 mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-[#a3c2c2] text-[#070a0a] rounded-full font-medium text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-4 bg-[#435064] rounded-xl text-center">
          <FaStar className="mx-auto mb-2 text-yellow-400" />
          <p>Stars</p>
          <p className="font-bold">{project.stars}</p>
        </div>
        <div className="p-4 bg-[#435064] rounded-xl text-center">
          <FaCodeBranch className="mx-auto mb-2 text-green-400" />
          <p>Forks</p>
          <p className="font-bold">{project.forks}</p>
        </div>
        <div className="p-4 bg-[#435064] rounded-xl text-center">
          <FaBug className="mx-auto mb-2 text-red-400" />
          <p>Open Issues</p>
          <p className="font-bold">{project.issues}</p>
        </div>
      </div>

      {/* Detailed Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#435064] p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Project Details</h2>
          <ul className="space-y-2 text-gray-200">
            <li><span className="font-semibold">Difficulty:</span> {project.difficulty}</li>
            <li><span className="font-semibold">Learning Curve:</span> {project.estimatedLearningCurve}</li>
            <li><span className="font-semibold">Initial Release:</span> {project.initialReleaseDate}</li>
            <li><span className="font-semibold">Last Major Release:</span> {project.lastMajorRelease}</li>
            <li><span className="font-semibold">Category:</span> {project.category}</li>
            <li><span className="font-semibold">Contributors:</span> {project.contributorCount}</li>
            <li><span className="font-semibold">Last Commit:</span> {project.lastCommitDate}</li>
            <li><span className="font-semibold">Roadmap Status:</span> {project.roadmapStatus}</li>
          </ul>
        </div>

        <div className="bg-[#435064] p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Links & Community</h2>
          <ul className="space-y-2 text-gray-200">
            <li><FaGithub className="inline mr-2" /> <a href={project.url} target="_blank" className="hover:text-[#a3c2c2]">Repository</a></li>
            {project.demo && <li><FaExternalLinkAlt className="inline mr-2" /> <a href={project.demo} target="_blank" className="hover:text-[#a3c2c2]">Demo</a></li>}
            {project.documentationUrl && <li><FaBook className="inline mr-2" /> <a href={project.documentationUrl} target="_blank" className="hover:text-[#a3c2c2]">Documentation</a></li>}
            {project.contributionGuidelinesUrl && <li><FaUser className="inline mr-2" /> <a href={project.contributionGuidelinesUrl} target="_blank" className="hover:text-[#a3c2c2]">Contribution Guide</a></li>}
            {project.communityChat && <li><span className="font-semibold">Community:</span> {project.communityChat}</li>}
            {project.funding && <li><span className="font-semibold">Funding:</span> {project.funding}</li>}
          </ul>
        </div>
      </div>

      {/* Advanced Stats */}
      <div className="bg-[#435064] p-6 rounded-xl mb-8">
        <h2 className="text-xl font-bold mb-4">Advanced Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-200">
          <div><span className="font-semibold">Watchers:</span> {project.watchers}</div>
          <div><span className="font-semibold">Pull Requests:</span> {project.pullRequestCount}</div>
          <div><span className="font-semibold">Avg Issue Close (days):</span> {project.avgIssueCloseTimeDays}</div>
          <div><span className="font-semibold">Dependencies:</span> {project.dependenciesCount}</div>
          <div><span className="font-semibold">Testing Coverage:</span> {project.testingCoverage}%</div>
        </div>
      </div>

      <button
        onClick={() => navigate("/projects")}
        className="px-6 py-3 bg-[#727ba1] rounded-lg hover:bg-[#a3c2c2] transition"
      >
        Back to Projects
      </button>
    </div>
  );
};

export default ProjectDetails;
