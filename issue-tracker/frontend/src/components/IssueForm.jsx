import { useState } from 'react';

const formStyle = {
  display: 'grid',
  gap: '0.5rem',
  marginBottom: '1rem',
};

const inputStyle = {
  padding: '0.4rem 0.5rem',
  fontSize: '1rem',
};

const buttonStyle = {
  padding: '0.5rem 1rem',
  fontSize: '1rem',
  cursor: 'pointer',
  width: 'fit-content',
};

export default function IssueForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(3);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('http://localhost:3001/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          priority: Number(priority),
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed: ${res.status}`);
      }

      setTitle('');
      setDescription('');
      setPriority(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input
        style={inputStyle}
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        style={inputStyle}
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />
      <label>
        Priority:{' '}
        <input
          style={{ ...inputStyle, width: 80 }}
          type="number"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        />
      </label>
      <button type="submit" style={buttonStyle} disabled={submitting}>
        {submitting ? 'Creating...' : 'Create Issue'}
      </button>
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
    </form>
  );
}
