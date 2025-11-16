import React from "react";
import { Link } from "react-router-dom";
import hero from "../assets/hero.jpg";

export default function Home() {
  return (
    <div className="bg-white rounded shadow p-6 flex flex-col md:flex-row items-center gap-6">
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold">Find trusted freelancers — build faster</h1>
        <p className="mt-3 text-gray-600">Discover projects, submit proposals, and collaborate — all from a clean UI.</p>
        <div className="mt-4 flex gap-3">
          <Link to="/projects" className="px-4 py-2 bg-blue-600 text-white rounded">Browse Projects</Link>
          <Link to="/auth/register" className="px-4 py-2 border rounded">Get Started</Link>
        </div>
      </div>
      <div className="md:w-1/2">
        <img src={hero} alt="hero" className="rounded shadow" />
      </div>
    </div>
  );
}
