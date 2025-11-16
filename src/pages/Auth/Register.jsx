import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register: registerUser } = useAuth();
  const nav = useNavigate();
  const { register, handleSubmit } = useForm({ defaultValues: { role: "freelancer" } });

  const onSubmit = (data) => {
    const res = registerUser({ name: data.name, email: data.email, role: data.role, bio: "", skills: [], profilePhotoUrl: "/images/user1.png" });
    if (res.success) nav("/dashboard");
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2">
          <label className="block text-sm">Name</label>
          <input {...register("name", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div className="mb-2">
          <label className="block text-sm">Email</label>
          <input {...register("email", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div className="mb-2">
          <label className="block text-sm">Role</label>
          <select {...register("role")} className="w-full border p-2 rounded">
            <option value="freelancer">Freelancer</option>
            <option value="client">Client</option>
          </select>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Register</button>
      </form>
    </div>
  );
}
