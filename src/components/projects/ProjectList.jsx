import React from "react";
import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  if (!projects || projects.length === 0) {
    return <div className="p-6 bg-white rounded shadow text-center">No projects found.</div>;
  }
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {projects.map(p => <ProjectCard key={p.projectId} project={p} />)}
    </div>
  );
}
