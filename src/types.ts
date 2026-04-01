export type AuthState = {
  isLoggedIn: boolean;
  user: { email: string } | null;
  loading: boolean;
  error: string | null;
};

export type ProjectStatus = "Active" | "Completed" | "Planned";

export type Task = {
  id: string;
  title: string;
  assignee: string;
  priority: "Low" | "Medium" | "High";
  completed: boolean;
};

export type Project = {
  id: string;
  name: string;
  owner: string;
  status: ProjectStatus;
  description: string;
  createdAt: string;
  progress: number;
  tasks: Task[];
};

export type ProjectsState = {
  list: Project[];
  selectedProject: Project | null;
  loading: boolean;
  error: string | null;
};
