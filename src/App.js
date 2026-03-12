import React, { useState, useEffect } from "react";

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [mood, setMood] = useState('');
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [journal, setJournal] = useState('');
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTimer(timer => timer + 1);
      }, 1000);
    } else if (!isRunning && timer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, timer]);

  const handleMoodSubmit = () => {
    setEntries([...entries, { type: 'mood', data: mood, date: new Date().toISOString() }]);
    setMood('');
    setCurrentView('home');
  };

  const handleJournalSubmit = () => {
    setEntries([...entries, { type: 'journal', data: journal, date: new Date().toISOString() }]);
    setJournal('');
    setCurrentView('home');
  };

  const renderHome = () => (
    <div style={styles.container}>
      <h1 style={styles.title}>Mindfulness Tracker</h1>
      <p style={styles.subtitle}>Welcome 🌸</p>
      <p style={styles.subtitle}>Track Mood • Meditate • Reflect</p>
      <div style={styles.buttonContainer}>
        <button style={styles.button} onClick={() => setCurrentView('mood')}>Track Mood</button>
        <button style={styles.button} onClick={() => setCurrentView('meditate')}>Meditate</button>
        <button style={styles.button} onClick={() => setCurrentView('reflect')}>Reflect</button>
        <button style={styles.button} onClick={() => setCurrentView('dashboard')}>Dashboard</button>
      </div>
    </div>
  );

  const renderMood = () => (
    <div style={styles.container}>
      <h2>How are you feeling?</h2>
      <select value={mood} onChange={(e) => setMood(e.target.value)} style={styles.select}>
        <option value="">Select Mood</option>
        <option value="Happy">Happy 😊</option>
        <option value="Sad">Sad 😢</option>
        <option value="Anxious">Anxious 😰</option>
        <option value="Calm">Calm 😌</option>
        <option value="Excited">Excited 🤩</option>
      </select>
      <button style={styles.button} onClick={handleMoodSubmit}>Submit</button>
      <button style={styles.button} onClick={() => setCurrentView('home')}>Back</button>
    </div>
  );

  const renderMeditate = () => (
    <div style={styles.container}>
      <h2>Meditation Timer</h2>
      <div style={styles.timer}>{Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</div>
      <button style={styles.button} onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button style={styles.button} onClick={() => { setTimer(0); setIsRunning(false); }}>Reset</button>
      <button style={styles.button} onClick={() => setCurrentView('home')}>Back</button>
    </div>
  );

  const renderReflect = () => (
    <div style={styles.container}>
      <h2>Journal Entry</h2>
      <textarea
        value={journal}
        onChange={(e) => setJournal(e.target.value)}
        placeholder="Write your thoughts..."
        style={styles.textarea}
      />
      <button style={styles.button} onClick={handleJournalSubmit}>Save Entry</button>
      <button style={styles.button} onClick={() => setCurrentView('home')}>Back</button>
    </div>
  );

  const renderDashboard = () => (
    <div style={styles.container}>
      <h2>Dashboard</h2>
      <h3>Your Entries</h3>
      {entries.length === 0 ? (
        <p>No entries yet.</p>
      ) : (
        <ul style={styles.list}>
          {entries.map((entry, index) => (
            <li key={index}>
              <strong>{entry.type}</strong>: {entry.data} - {new Date(entry.date).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
      <button style={styles.button} onClick={() => setCurrentView('home')}>Back</button>
    </div>
  );

  switch (currentView) {
    case 'mood':
      return renderMood();
    case 'meditate':
      return renderMeditate();
    case 'reflect':
      return renderReflect();
    case 'dashboard':
      return renderDashboard();
    default:
      return renderHome();
  }
}

const styles = {
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    padding: "20px"
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "10px"
  },
  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "20px"
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  select: {
    padding: "10px",
    fontSize: "16px",
    marginBottom: "20px"
  },
  timer: {
    fontSize: "48px",
    marginBottom: "20px"
  },
  textarea: {
    width: "300px",
    height: "200px",
    padding: "10px",
    fontSize: "16px",
    marginBottom: "20px"
  },
  list: {
    textAlign: "left",
    maxWidth: "400px"
  }
};