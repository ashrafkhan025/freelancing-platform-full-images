import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import Spinner from "../components/ui/Spinner";
import ProposalForm from "../components/proposals/ProposalForm";
import { useAuth } from "../context/AuthContext";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    api.getProjectById(id).then(res => setProject(res.data));
  }, [id]);

  if (!project) return <Spinner />;

  const handleSubmitProposal = async (payload) => {
    if (user) payload.freelancerId = user.userId;
    const res = await api.submitProposal(payload);
    if (res.success) alert("Proposal submitted");
    return res;
  };

  return (
    <div>
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-xl font-semibold">{project.title}</h2>
        <p className="text-gray-600 mt-2">{project.description}</p>
        <div className="mt-3 text-sm text-gray-700">
          <div>Budget: ₹{project.budget.min} - ₹{project.budget.max}</div>
          <div>Deadline: {project.deadline}</div>
          <div>Status: {project.status}</div>
        </div>
      </div>

      {user?.role === "freelancer" && (
        <ProposalForm projectId={project.projectId} onSubmit={handleSubmitProposal} />
      )}

      {user?.role === "client" && (
        <div className="bg-white rounded shadow p-4 mt-4">
          <h4 className="font-semibold">Proposals received</h4>
          <p className="text-sm text-gray-600 mt-2">(Client view — list of proposals would appear here.)</p>
        </div>
      )}
    </div>
  );
}
