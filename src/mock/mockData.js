const MOCK = {
  users: [
    {
      userId: "u_100",
      name: "Asha Freelancer",
      email: "asha@example.com",
      role: "freelancer",
      bio: "Frontend developer",
      skills: ["react", "tailwind"],
      profilePhotoUrl: "/images/user1.png"
    },
    {
      userId: "u_101",
      name: "Ravi Client",
      email: "ravi@example.com",
      role: "client",
      bio: "Product owner",
      skills: [],
      profilePhotoUrl: "/images/user2.png"
    }
  ],
  currentUser: {
    userId: "u_100",
    name: "Asha Freelancer",
    email: "asha@example.com",
    role: "freelancer",
    bio: "Frontend developer",
    skills: ["react", "tailwind"],
    profilePhotoUrl: "/images/user1.png"
  },
  projects: [
    {
      projectId: "p_1",
      clientId: "u_101",
      title: "React Landing Page",
      description: "Create a responsive landing page using React.js and Tailwind CSS.",
      budget: { min: 200, max: 400 },
      deadline: "2025-12-31",
      status: "open",
      skills: ["react", "tailwind"],
      createdAt: "2025-11-01T08:00:00Z"
    },
    {
      projectId: "p_2",
      clientId: "u_101",
      title: "Job Board UI",
      description: "Design and implement job board UI components & filters.",
      budget: { min: 300, max: 600 },
      deadline: "2025-12-20",
      status: "open",
      skills: ["react", "css"],
      createdAt: "2025-10-25T08:00:00Z"
    }
  ],
  proposals: [
    {
      proposalId: "prop_1",
      projectId: "p_1",
      freelancerId: "u_100",
      coverMessage: "I can build this landing page in 5 days.",
      bidAmount: 300,
      timelineDays: 5,
      createdAt: "2025-11-02T10:00:00Z",
      status: "pending"
    }
  ]
};

export default MOCK;
