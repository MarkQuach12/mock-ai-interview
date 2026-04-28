import { useEffect, useState } from 'react';
import IssueList from './components/IssueList.jsx';
import IssueForm from './components/IssueForm.jsx';

const containerStyle = {
  fontFamily: 'system-ui, sans-serif',
  maxWidth: 720,
  margin: '0 auto',
  padding: '1.5rem',
};

const headingStyle = {
  borderBottom: '1px solid #ddd',
  paddingBottom: '0.5rem',
};

export default function App() {
  const [issues, setIssues] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/issues')
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then(setIssues)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Issue Tracker</h1>
      <IssueForm />
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
      <IssueList issues={issues} />
    </div>
  );
}
