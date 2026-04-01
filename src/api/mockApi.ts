import type { Project } from "../types";

const projects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    owner: "John Doe",
    status: "Active",
    description: "Redesign company website with new visuals.",
    createdAt: "Jan 16, 2022",
    progress: 62,
    tasks: [
      {
        id: "t1",
        title: "Design Homepage",
        assignee: "Jane Smith",
        priority: "Medium",
        completed: true,
      },
      {
        id: "t2",
        title: "Develop Navigation",
        assignee: "Mike Johnson",
        priority: "High",
        completed: false,
      },
      {
        id: "t3",
        title: "Content Writing",
        assignee: "Sarah Lee",
        priority: "Low",
        completed: false,
      },
      {
        id: "t4",
        title: "QA Testing",
        assignee: "John Doe",
        priority: "High",
        completed: false,
      },
    ],
  },
  {
    id: "2",
    name: "Mobile App Launch",
    owner: "Jane Smith",
    status: "Completed",
    description: "Launch mobile app to app stores.",
    createdAt: "Feb 20, 2022",
    progress: 100,
    tasks: [
      {
        id: "t5",
        title: "UI Kit",
        assignee: "Jane Smith",
        priority: "Medium",
        completed: true,
      },
      {
        id: "t6",
        title: "Store Submission",
        assignee: "Mike Johnson",
        priority: "High",
        completed: true,
      },
    ],
  },
  {
    id: "3",
    name: "Marketing Campaign",
    owner: "Mike Johnson",
    status: "Planned",
    description: "Start a digital marketing campaign.",
    createdAt: "Mar 5, 2022",
    progress: 45,
    tasks: [
      {
        id: "t7",
        title: "Strategy",
        assignee: "Sarah Lee",
        priority: "Medium",
        completed: false,
      },
      {
        id: "t8",
        title: "Copywriting",
        assignee: "John Doe",
        priority: "Low",
        completed: false,
      },
    ],
  },
];

function simulateNetworkDelay<T>(data: T, fail = false): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) {
        reject(new Error("Network error"));
      } else {
        resolve(data);
      }
    }, 600);
  });
}

function cloneProject(project: Project): Project {
  return {
    ...project,
    tasks: project.tasks.map((task) => ({ ...task })),
  };
}

export const api = {
  login: async (email: string, password: string) => {
    if (email && password && password.length >= 6) {
      return simulateNetworkDelay({ email });
    }
    throw new Error("Invalid credentials");
  },

  fetchProjects: async () => {
    return simulateNetworkDelay(projects.map(cloneProject));
  },

  fetchProjectById: async (id: string) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return simulateNetworkDelay(null, true);
    return simulateNetworkDelay(cloneProject(project));
  },

  updateTask: async (projectId: string, taskId: string, completed: boolean) => {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return simulateNetworkDelay(null, true);
    const task = project.tasks.find((t) => t.id === taskId);
    if (!task) return simulateNetworkDelay(null, true);
    task.completed = completed;
    const completedTasks = project.tasks.filter((t) => t.completed).length;
    project.progress = Math.round(
      (completedTasks / project.tasks.length) * 100,
    );
    return simulateNetworkDelay({ ...task });
  },

  createProject: async (
    payload: Omit<Project, "id" | "createdAt" | "progress" | "tasks">,
  ) => {
    const newProject: Project = {
      id: String(Date.now()),
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      progress: 0,
      tasks: [],
      ...payload,
    };
    projects.push(newProject);
    return simulateNetworkDelay(cloneProject(newProject));
  },

  editProject: async (id: string, payload: Partial<Project>) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return simulateNetworkDelay(null, true);
    Object.assign(project, payload);
    return simulateNetworkDelay(cloneProject(project));
  },
};
