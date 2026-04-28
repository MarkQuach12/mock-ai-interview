const listStyle = {
  listStyle: 'none',
  padding: 0,
  marginTop: '1rem',
};

const itemStyle = {
  border: '1px solid #ddd',
  borderRadius: 4,
  padding: '0.75rem 1rem',
  marginBottom: '0.5rem',
};

const metaStyle = {
  fontSize: '0.85rem',
  color: '#555',
  marginTop: '0.25rem',
};

export default function IssueList({ issues }) {
  if (!issues || issues.length === 0) {
    return <p>No issues yet.</p>;
  }

  return (
    <ul style={listStyle}>
      {issues.map((issue) => (
        <li key={issue.id} style={itemStyle}>
          <strong>{issue.title}</strong>
          <div style={metaStyle}>
            Status: {issue.status} &middot; Priority: {issue.priority}
          </div>
        </li>
      ))}
    </ul>
  );
}
