import { FormEvent, useState } from 'react';
import {
  Project,
  ProjectDocument,
  ProjectFormData,
  ProjectStatus,
} from '../types/project';

interface ProjectFormProps {
  defaultStatus: ProjectStatus;
  initialProject?: Project | null;
  onSubmit: (data: ProjectFormData) => void;
  onCancel: () => void;
}

function ProjectForm({
  defaultStatus,
  initialProject,
  onSubmit,
  onCancel,
}: ProjectFormProps) {
  const [name, setName] = useState(initialProject?.name ?? '');
  const [description, setDescription] = useState(
    initialProject?.description ?? ''
  );
  const [techInput, setTechInput] = useState(
    initialProject?.technologies.join(', ') ?? ''
  );
  const [githubUrl, setGithubUrl] = useState(initialProject?.githubUrl ?? '');
  const [liveUrl, setLiveUrl] = useState(initialProject?.liveUrl ?? '');
  const [status, setStatus] = useState<ProjectStatus>(
    initialProject?.status ?? defaultStatus
  );
  const [documents, setDocuments] = useState<ProjectDocument[]>(
    initialProject?.documents ?? []
  );
  const [docName, setDocName] = useState('');
  const [docUrl, setDocUrl] = useState('');

  const handleAddDocument = () => {
    const trimmedName = docName.trim();
    const trimmedUrl = docUrl.trim();
    if (!trimmedName && !trimmedUrl) return;

    setDocuments((prev) => [
      ...prev,
      {
        id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmedName || 'Document',
        url: trimmedUrl,
      },
    ]);
    setDocName('');
    setDocUrl('');
  };

  const handleRemoveDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const technologies = techInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      technologies,
      githubUrl: githubUrl.trim(),
      liveUrl: liveUrl.trim(),
      documents,
      status,
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h3>{initialProject ? 'Edit Project' : 'Add New Project'}</h3>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="project-name">Project Name *</label>
          <input
            id="project-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. DevTrack Dashboard"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="project-status">Status</label>
          <select
            id="project-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="upcoming">Upcoming</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="project-description">Description</label>
        <textarea
          id="project-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief summary of the project..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="project-tech">Technologies (comma-separated)</label>
        <input
          id="project-tech"
          type="text"
          value={techInput}
          onChange={(e) => setTechInput(e.target.value)}
          placeholder="React, TypeScript, Node.js"
        />
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="project-github">GitHub URL</label>
          <input
            id="project-github"
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/username/repo"
          />
        </div>

        <div className="form-group">
          <label htmlFor="project-live">Live Project URL</label>
          <input
            id="project-live"
            type="url"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="https://your-project.com"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Document Attachments</label>
        <div className="doc-input-row">
          <input
            type="text"
            value={docName}
            onChange={(e) => setDocName(e.target.value)}
            placeholder="Document title (e.g. Architecture Spec)"
          />
          <input
            type="url"
            value={docUrl}
            onChange={(e) => setDocUrl(e.target.value)}
            placeholder="Document URL (https://...)"
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleAddDocument}
          >
            Attach
          </button>
        </div>

        {documents.length > 0 && (
          <ul className="attached-docs-list">
            {documents.map((doc) => (
              <li key={doc.id}>
                <span>
                  {doc.name}
                  {doc.url ? ` (${doc.url})` : ''}
                </span>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemoveDocument(doc.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {initialProject ? 'Save Changes' : 'Create Project'}
        </button>
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;
