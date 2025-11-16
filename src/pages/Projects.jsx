import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import ProjectList from "../components/projects/ProjectList";
import Spinner from "../components/ui/Spinner";

export default function Projects() {
  const [projects, setProjects] = useState(null);

  useEffect(() => {
    api.getProjects().then(res => setProjects(res.data || []));
  }, []);

  if (!projects) return <Spinner />;

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Projects</h2>
      </div>
      <ProjectList projects={projects} />
    </>
  );
}
