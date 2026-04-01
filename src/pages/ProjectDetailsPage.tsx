import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  fetchProjectById,
  toggleTaskStatus,
  clearSelectedProject,
} from "../store/projectsSlice";
import type { RootState, AppDispatch } from "../store";
import Spinner from "../components/Spinner";
import TaskItem from "../components/TaskItem";

const BackIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M15 18 9 12l6-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ProjectDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { selectedProject, loading, error } = useSelector(
    (state: RootState) => state.projects,
  );
  const [updatingTask, setUpdatingTask] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    dispatch(fetchProjectById(id));

    return () => {
      dispatch(clearSelectedProject());
    };
  }, [dispatch, id]);

  const totalTasks = selectedProject?.tasks.length ?? 0;
  const completedTasks = useMemo(
    () => selectedProject?.tasks.filter((t) => t.completed).length ?? 0,
    [selectedProject],
  );

  if (loading && !selectedProject) {
    return <Spinner label="Loading project details..." />;
  }

  if (!selectedProject) {
    return (
      <div className="details-shell">
        <div className="section-block">
          <div className="empty-state">
            <div className="empty-illustration" />
            <h3>Project not found</h3>
            <p>The project you requested could not be loaded.</p>
          </div>
        </div>
      </div>
    );
  }

  const statusClassName = `status-badge status-${selectedProject.status.toLowerCase()}`;
  const ownerInitials = selectedProject.owner
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleTaskToggle = async (taskId: string, completed: boolean) => {
    setUpdatingTask(taskId);
    try {
      await dispatch(
        toggleTaskStatus({ projectId: selectedProject.id, taskId, completed }),
      ).unwrap();
    } catch (e) {
    } finally {
      setUpdatingTask(null);
    }
  };

  return (
    <div className="details-shell">
      <div className="details-header">
        <div className="details-top">
          <div className="details-top tight">
            <button
              type="button"
              className="details-back"
              onClick={() => navigate(-1)}
            >
              <BackIcon />
              <span>Back</span>
            </button>
            <h1>{selectedProject.name}</h1>
          </div>
          <Link
            to={`/projects/${selectedProject.id}/edit`}
            className="button-outline inline-link"
          >
            Edit Project
          </Link>
        </div>

        <div className="details-hero">
          <span className="avatar">{ownerInitials}</span>

          <div className="details-heading">
            <div className="meta-row">
              <strong>{selectedProject.owner}</strong>
            </div>
            <div className="details-meta">
              <span>
                Status:{" "}
                <span className={statusClassName}>
                  {selectedProject.status}
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="details-meta details-meta-bottom">
          <span>Created: {selectedProject.createdAt}</span>
          <span>
            Progress: {completedTasks}/{totalTasks} tasks
          </span>
        </div>
      </div>

      <div className="section-block">
        <div className="section-header">
          <h2>Tasks</h2>
        </div>

        {selectedProject.tasks.length > 0 ? (
          <ul className="task-list plain">
            {selectedProject.tasks.map((task, index) => (
              <TaskItem
                key={task.id}
                task={task}
                index={index}
                onToggle={(completed) => handleTaskToggle(task.id, completed)}
                isUpdating={updatingTask === task.id}
              />
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <div className="empty-illustration" />
            <h3>No tasks found</h3>
            <p>No tasks match your search.</p>
          </div>
        )}

        {error ? <p className="helper-error">{error}</p> : null}
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
