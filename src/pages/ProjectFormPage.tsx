import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  clearSelectedProject,
  createProject,
  editProject,
  fetchProjectById,
} from "../store/projectsSlice";
import type { RootState, AppDispatch } from "../store";
import Spinner from "../components/Spinner";

const ProjectFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { selectedProject, loading, error } = useSelector(
    (state: RootState) => state.projects,
  );

  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [status, setStatus] = useState<"Active" | "Completed" | "Planned">(
    "Active",
  );
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchProjectById(id));
      return;
    }

    dispatch(clearSelectedProject());
    setName("");
    setOwner("");
    setStatus("Active");
    setDescription("");
  }, [dispatch, id]);

  useEffect(() => {
    if (id && selectedProject?.id === id) {
      setName(selectedProject.name);
      setOwner(selectedProject.owner);
      setStatus(selectedProject.status);
      setDescription(selectedProject.description);
      return;
    }

    if (!id) {
      setName("");
      setOwner("");
      setStatus("Active");
      setDescription("");
    }
  }, [id, selectedProject]);

  useEffect(() => {
    if (!loading && submitted && !error) {
      navigate("/dashboard");
    }
  }, [submitted, loading, error, navigate]);

  const isValid = name.trim().length > 0 && owner.trim().length > 0;
  const showRequiredMessage = submitted && !isValid;
  const ownerOptions = Array.from(
    new Set(["John Doe", "Jane Smith", "Mike Johnson", "Sarah Lee"]),
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!isValid || loading) return;

    if (id) {
      await dispatch(
        editProject({ id, payload: { name, owner, status, description } }),
      ).unwrap();
    } else {
      await dispatch(
        createProject({ name, owner, status, description }),
      ).unwrap();
    }
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  if (id && loading && !selectedProject) {
    return <Spinner label="Loading project form..." />;
  }

  return (
    <div className="modal-page">
      <div className="modal-card">
        <div className="modal-header">
          <div className="details-top tight">
            <div>
              <h2>{id ? "Edit Project" : "Create Project"}</h2>
            </div>

            <button
              type="button"
              className="button-ghost"
              onClick={handleCancel}
              aria-label="Close form"
            >
              x
            </button>
          </div>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="project-name">Project Name</label>
            <input
              id="project-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E-commerce Site"
            />
          </div>

          <div className="field">
            <label htmlFor="project-owner">Owner</label>
            <select
              id="project-owner"
              value={owner}
              className="auto-complete"
              onChange={(e) => setOwner(e.target.value)}
            >
              <option value="">Select Owner</option>
              {ownerOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="project-status">Status</label>
            <select
              id="project-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as typeof status)}
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="project-description">Description</label>
            <textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Building a new ecommerce platform."
            />
          </div>

          {showRequiredMessage ? (
            <p className="helper-error">Project name and owner are required.</p>
          ) : null}
          {!!error ? <p className="helper-error">{error}</p> : null}

          <div className="form-actions">
            <button
              type="button"
              className="button-secondary"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button-primary"
              disabled={!isValid || loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectFormPage;
