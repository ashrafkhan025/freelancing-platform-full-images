import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white">
      <h3 className="text-lg font-semibold">{project.title}</h3>
      <p className="text-sm text-gray-600 mt-2 line-clamp-3">{project.description}</p>
      <div className="mt-3 flex items-center justify-between text-sm">
        <div>Budget: ₹{project.budget.min} - ₹{project.budget.max}</div>
        <Link to={`/projects/${project.projectId}`} className="text-blue-600 hover:underline">View</Link>
      </div>
    </div>
  );
}
