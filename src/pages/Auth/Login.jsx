import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    const res = login(data.email, data.password);
    if (res.success) nav("/dashboard");
    else alert(res.message || "Login failed");
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="block text-sm">Email</label>
          <input {...register("email")} className="w-full border p-2 rounded" />
        </div>
        <div className="mb-3">
          <label className="block text-sm">Password</label>
          <input type="password" {...register("password")} className="w-full border p-2 rounded" />
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
      </form>
    </div>
  );
}
