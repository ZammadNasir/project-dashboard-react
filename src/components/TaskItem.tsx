import type { Task } from "../types";

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M6 12.5 10 16.5 18 8.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const getInitials = (value: string) =>
  value
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const updatedLabels = [
  "Updated: Today",
  "Updated: 1 day ago",
  "Updated: 3 days ago",
  "Updated: 5 days ago",
];

const TaskItem: React.FC<{
  task: Task;
  onToggle: (completed: boolean) => void;
  isUpdating: boolean;
  index: number;
}> = ({ task, onToggle, isUpdating, index }) => {
  const priorityClassName = `priority-badge priority-${task.priority.toLowerCase()}`;
  const stateClassName = `task-state ${task.completed ? "is-complete" : "is-pending"}`;

  return (
    <li className="task-row">
      <div className="task-main">
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <input
            className="task-check"
            type="checkbox"
            checked={task.completed}
            disabled={isUpdating}
            onChange={(e) => onToggle(e.target.checked)}
            aria-label={`Mark ${task.title} as ${task.completed ? "incomplete" : "complete"}`}
          />
          <div>
            <h3 className="task-title">{task.title}</h3>
            <div className="task-subtitle">
              <span className="avatar">{getInitials(task.assignee)}</span>
              <span>{task.assignee}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="task-side">
        <span className={priorityClassName}>{task.priority}</span>
        <span className="task-updated">
          {updatedLabels[index] ?? "Updated: Recently"}
        </span>
      </div>

      <span
        className={stateClassName}
        aria-label={task.completed ? "Completed task" : "Pending task"}
      >
        <CheckIcon />
      </span>
    </li>
  );
};

export default TaskItem;
