import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const { register, handleSubmit } = useForm({ defaultValues: user });

  const onSubmit = (data) => {
    setUser(prev => ({ ...prev, ...data }));
    alert("Profile updated (local)");
  };

  return (
    <div className="max-w-xl bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2">
          <label className="block text-sm">Name</label>
          <input {...register("name")} className="w-full border p-2 rounded" />
        </div>
        <div className="mb-2">
          <label className="block text-sm">Email</label>
          <input {...register("email")} className="w-full border p-2 rounded" />
        </div>
        <div className="mb-2">
          <label className="block text-sm">Bio</label>
          <textarea {...register("bio")} className="w-full border p-2 rounded" rows="3" />
        </div>
        <div className="mb-2">
          <label className="block text-sm">Skills (comma separated)</label>
          <input {...register("skills")} className="w-full border p-2 rounded" />
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
      </form>
    </div>
  );
}
