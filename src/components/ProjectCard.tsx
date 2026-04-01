import { useNavigate } from "react-router-dom";
import type { Project } from "../types";

const getInitials = (value: string) =>
  value
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const getProgressClassName = (project: Project) => {
  if (project.status === "Completed" || project.progress >= 90) {
    return "progress-success";
  }

  if (project.status === "Planned" || project.progress < 50) {
    return "progress-danger";
  }

  return "progress-primary";
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const nav = useNavigate();
  const completedTasks = project.tasks.filter((task) => task.completed).length;
  const progressClassName = getProgressClassName(project);
  const statusClassName = `status-badge status-${project.status.toLowerCase()}`;

  return (
    <article
      className="project-card"
      onClick={() => nav(`/projects/${project.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          nav(`/projects/${project.id}`);
        }
      }}
    >
      <div className="project-card-header">
        <div>
          <h3 className="project-card-title">{project.name}</h3>
          <div className="meta-row">
            <span className="avatar">{getInitials(project.owner)}</span>
            <span>{project.owner}</span>
          </div>
        </div>
      </div>

      <div className="progress-track" aria-hidden="true">
        <div
          className={`progress-fill ${progressClassName}`}
          style={{ width: `${project.progress}%` }}
        />
      </div>

      <div className="project-card-footer">
        <span>
          {completedTasks}/{project.tasks.length || 0} Tasks
        </span>
        <span>Created: {project.createdAt}</span>
      </div>
    </article>
  );
};

export default ProjectCard;
