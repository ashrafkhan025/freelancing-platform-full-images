import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaWallet } from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <header className="bg-white shadow">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="logo" className="h-8 w-8"/>
          <span className="text-xl font-semibold">Decentralised Freelancing</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/projects" className="hover:underline">Projects</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:underline">Dashboard</Link>
              <Link to="/profile" className="hover:underline">{user.name.split(" ")[0]}</Link>
              <button className="px-3 py-1 border rounded" onClick={() => { logout(); nav("/"); }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="px-3 py-1 border rounded">Login</Link>
              <Link to="/auth/register" className="px-3 py-1 bg-blue-600 text-white rounded">Register</Link>
            </>
          )}
          <button className="ml-2 px-3 py-1 bg-yellow-100 rounded flex items-center gap-2">
            <FaWallet /> Connect Wallet
          </button>
        </nav>
      </div>
    </header>
);
}
