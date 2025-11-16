import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <div className="bg-white rounded shadow p-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Welcome, {user?.name || "User"}</h2>
          <p className="text-gray-600 mt-1">Role: <span className="font-medium">{user?.role}</span></p>
        </div>
        <div className="flex gap-3">
          {user?.role === "client" ? (
            <Link to="/projects/new" className="px-3 py-2 bg-blue-600 text-white rounded">Post Project</Link>
          ) : (
            <Link to="/projects" className="px-3 py-2 bg-blue-600 text-white rounded">Browse Projects</Link>
          )}
          <Link to="/profile" className="px-3 py-2 border rounded">Edit Profile</Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h4 className="font-semibold">Active Projects</h4>
          <p className="text-2xl mt-2">—</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h4 className="font-semibold">Proposals</h4>
          <p className="text-2xl mt-2">—</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h4 className="font-semibold">Notifications</h4>
          <p className="text-2xl mt-2">—</p>
        </div>
      </div>
    </div>
  );
}
