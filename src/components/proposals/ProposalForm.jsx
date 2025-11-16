import React from "react";
import { useForm } from "react-hook-form";

export default function ProposalForm({ projectId, onSubmit }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const submit = (data) => {
    const payload = { projectId, freelancerId: "u_placeholder", coverMessage: data.message, bidAmount: Number(data.bid), timelineDays: Number(data.timeline) };
    onSubmit(payload).then(() => reset());
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="bg-white p-4 rounded shadow mt-4">
      <h4 className="font-semibold mb-2">Submit a Proposal</h4>
      <div className="mb-2">
        <label className="block text-sm">Cover Message</label>
        <textarea {...register("message", { required: true, minLength: 20 })} className="w-full border p-2 rounded" rows="4" />
        {errors.message && <div className="text-red-500 text-sm">Please enter at least 20 characters.</div>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div>
          <label className="block text-sm">Bid Amount (₹)</label>
          <input type="number" {...register("bid", { required: true, min: 1 })} className="w-full border p-2 rounded" />
          {errors.bid && <div className="text-red-500 text-sm">Enter a valid amount.</div>}
        </div>
        <div>
          <label className="block text-sm">Timeline (days)</label>
          <input type="number" {...register("timeline", { required: true, min: 1 })} className="w-full border p-2 rounded" />
          {errors.timeline && <div className="text-red-500 text-sm">Enter a valid timeline.</div>}
        </div>
      </div>
      <div className="mt-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Submit Proposal</button>
      </div>
    </form>
  );
}
