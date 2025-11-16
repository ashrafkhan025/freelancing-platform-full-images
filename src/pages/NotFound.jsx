import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="bg-white rounded shadow p-6 text-center">
      <h2 className="text-2xl font-semibold">404 - Page not found</h2>
      <p className="mt-3">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded">Go Home</Link>
    </div>
  );
}
