// mock API wrapper. Replace with axios for real backend.
import MOCK from "../mock/mockData";

export const api = {
  getProjects: async () => {
    return { success: true, data: MOCK.projects };
  },
  getProjectById: async (id) => {
    const p = MOCK.projects.find(x => x.projectId === id);
    return { success: !!p, data: p };
  },
  postProject: async (payload) => {
    const project = { ...payload, projectId: `p_${Date.now()}`, createdAt: new Date().toISOString() };
    MOCK.projects.unshift(project);
    return { success: true, data: project };
  },
  getProposalsForUser: async (userId) => {
    const proposals = MOCK.proposals.filter(p => p.freelancerId === userId || p.clientId === userId);
    return { success: true, data: proposals };
  },
  submitProposal: async (payload) => {
    const proposal = { ...payload, proposalId: `prop_${Date.now()}`, createdAt: new Date().toISOString(), status: "pending" };
    MOCK.proposals.unshift(proposal);
    return { success: true, data: proposal };
  }
};
