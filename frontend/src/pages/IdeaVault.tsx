import { FormEvent, useState } from 'react';
import { Idea } from '../types/project';

interface IdeaVaultProps {
  ideas: Idea[];
  onAddIdea: (title: string, description: string, tags: string[]) => void;
  onDeleteIdea: (id: string) => void;
}

function IdeaVault({ ideas, onAddIdea, onDeleteIdea }: IdeaVaultProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    onAddIdea(title.trim(), description.trim(), tags);
    setTitle('');
    setDescription('');
    setTagsInput('');
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Idea Vault</h1>
          <p className="page-subtitle">
            Capture raw project ideas and concepts for later.
          </p>
        </div>
      </div>

      <form className="card form-card" onSubmit={handleSubmit}>
        <h3>Add New Idea</h3>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="idea-title">Idea Title *</label>
            <input
              id="idea-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. CLI Bookmark Manager"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="idea-tags">Tags (comma-separated)</label>
            <input
              id="idea-tags"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="CLI, TypeScript"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="idea-description">Description</label>
          <textarea
            id="idea-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the idea or problem it solves..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            + Add Idea
          </button>
        </div>
      </form>

      {ideas.length === 0 ? (
        <div className="card empty-state">
          <p>No ideas in the vault yet.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {ideas.map((idea) => (
            <article key={idea.id} className="card idea-card">
              <div className="card-header">
                <h3 className="card-title">{idea.title}</h3>
                <span className="card-date">{idea.createdAt}</span>
              </div>

              {idea.description && (
                <p className="card-description">{idea.description}</p>
              )}

              {idea.tags.length > 0 && (
                <div className="tag-list">
                  {idea.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="card-actions">
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => onDeleteIdea(idea.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default IdeaVault;
