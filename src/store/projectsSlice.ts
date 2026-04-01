import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { api } from "../api/mockApi";
import type { Project, ProjectsState, Task } from "../types";

const initialState: ProjectsState = {
  list: [],
  selectedProject: null,
  loading: false,
  error: null,
};

export const fetchProjects = createAsyncThunk("projects/fetchAll", async () => {
  const data = await api.fetchProjects();
  return data;
});

export const fetchProjectById = createAsyncThunk(
  "projects/fetchById",
  async (id: string) => {
    const data = await api.fetchProjectById(id);
    return data;
  },
);

export const toggleTaskStatus = createAsyncThunk(
  "projects/toggleTaskStatus",
  async ({
    projectId,
    taskId,
    completed,
  }: {
    projectId: string;
    taskId: string;
    completed: boolean;
  }) => {
    const data = await api.updateTask(projectId, taskId, completed);
    return { projectId, taskId, completed, updatedTask: data as Task };
  },
);

export const createProject = createAsyncThunk(
  "projects/create",
  async (payload: Omit<Project, "id" | "createdAt" | "progress" | "tasks">) => {
    const data = await api.createProject(payload);
    return data;
  },
);

export const editProject = createAsyncThunk(
  "projects/edit",
  async ({ id, payload }: { id: string; payload: Partial<Project> }) => {
    const data = await api.editProject(id, payload);
    return data;
  },
);

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    clearProjectError(state) {
      state.error = null;
    },
    clearSelectedProject(state) {
      state.selectedProject = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProjects.fulfilled,
        (state, action: PayloadAction<Project[]>) => {
          state.loading = false;
          state.list = action.payload;
        },
      )
      .addCase(fetchProjects.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load projects";
      })

      .addCase(fetchProjectById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProjectById.fulfilled,
        (state, action: PayloadAction<Project | null>) => {
          state.loading = false;
          state.selectedProject = action.payload;
        },
      )
      .addCase(fetchProjectById.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load project details";
      })

      .addCase(toggleTaskStatus.pending, (state) => {
        state.error = null;
      })
      .addCase(toggleTaskStatus.fulfilled, (state, action) => {
        state.error = null;
        const project = state.list.find(
          (p) => p.id === action.payload.projectId,
        );
        if (project) {
          const task = project.tasks.find(
            (t) => t.id === action.payload.taskId,
          );
          if (task) {
            task.completed = action.payload.completed;
          }
          const completedCount = project.tasks.filter(
            (t) => t.completed,
          ).length;
          project.progress = Math.round(
            (completedCount / project.tasks.length) * 100,
          );
        }

        if (
          state.selectedProject?.id === action.payload.projectId &&
          state.selectedProject.tasks
        ) {
          const task = state.selectedProject.tasks.find(
            (t) => t.id === action.payload.taskId,
          );
          if (task) task.completed = action.payload.completed;
          state.selectedProject.progress =
            project?.progress ?? state.selectedProject.progress;
        }
      })
      .addCase(toggleTaskStatus.rejected, (state, action) => {
        state.error =
          action.error.message ?? "Failed to update task state";
      })

      .addCase(createProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.list.push(action.payload);
        }
      })
      .addCase(createProject.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to create project";
      })

      .addCase(editProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editProject.fulfilled, (state, action) => {
        state.loading = false;
        const project = action.payload;
        if (!project) {
          state.error = "Project not found";
          return;
        }
        const index = state.list.findIndex((item) => item.id === project.id);
        if (index !== -1) state.list[index] = project;
        if (state.selectedProject?.id === project.id)
          state.selectedProject = project;
      })
      .addCase(editProject.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to edit project";
      });
  },
});

export const { clearProjectError, clearSelectedProject } =
  projectsSlice.actions;

export default projectsSlice.reducer;
