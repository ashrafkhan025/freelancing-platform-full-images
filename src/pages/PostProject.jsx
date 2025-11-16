import React from "react";
import { useForm } from "react-hook-form";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function PostProject() {
  const { register, handleSubmit } = useForm();
  const nav = useNavigate();

  const onSubmit = async (data) => {
    const payload = {
      clientId: "u_client_placeholder",
      title: data.title,
      description: data.description,
      budget: { min: Number(data.minBudget), max: Number(data.maxBudget) },
      deadline: data.deadline,
      status: "open",
      skills: data.skills ? data.skills.split(",").map(s => s.trim()) : []
    };
    const res = await api.postProject(payload);
    if (res.success) {
      alert("Project posted");
      nav("/projects");
    }
  };

  return (
    <div className="max-w-2xl bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Post New Project</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2">
          <label className="block text-sm">Title</label>
          <input {...register("title", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div className="mb-2">
          <label className="block text-sm">Description</label>
          <textarea {...register("description", { required: true })} className="w-full border p-2 rounded" rows="4" />
        </div>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div>
            <label className="block text-sm">Min Budget</label>
            <input type="number" {...register("minBudget", { required: true })} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm">Max Budget</label>
            <input type="number" {...register("maxBudget", { required: true })} className="w-full border p-2 rounded" />
          </div>
        </div>
        <div className="mb-2">
          <label className="block text-sm">Deadline</label>
          <input type="date" {...register("deadline", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div className="mb-2">
          <label className="block text-sm">Skills (comma separated)</label>
          <input {...register("skills")} className="w-full border p-2 rounded" />
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Post Project</button>
      </form>
    </div>
  );
}
