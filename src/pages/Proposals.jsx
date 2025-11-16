import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/ui/Spinner";

export default function Proposals() {
  const { user } = useAuth();
  const [proposals, setProposals] = useState(null);

  useEffect(() => {
    if (user) {
      api.getProposalsForUser(user.userId).then(res => setProposals(res.data || []));
    }
  }, [user]);

  if (!proposals) return <Spinner />;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Proposals</h2>
      <div className="space-y-3">
        {proposals.length === 0 && <div className="bg-white p-4 rounded shadow">No proposals found.</div>}
        {proposals.map(p => (
          <div key={p.proposalId} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">Project: {p.projectId}</div>
                <div className="text-sm text-gray-600">{p.coverMessage}</div>
              </div>
              <div className="text-right">
                <div className="text-sm">₹{p.bidAmount}</div>
                <div className="text-xs text-gray-500">{p.status}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
