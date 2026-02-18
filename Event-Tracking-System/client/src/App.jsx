import { useEffect, useState } from "react";

function App() {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    const response = await fetch("http://localhost:5000/api/events");
    const data = await response.json();
    setEvents(data);
  };

  const sendEvent = async () => {
    await fetch("http://localhost:5000/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        type: "click",
        metadata: {
          button: "Test Button",
          page: "home"
        }
      })
    });
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Event Tracking System</h1>

        <div style={{ marginBottom: "20px" }}>
          <button style={styles.button} onClick={sendEvent}>
            Test Button
          </button>

          <button style={styles.refreshButton} onClick={fetchEvents}>
            Refresh Table
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Type</th>
              <th>Metadata</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td>{event.type}</td>
                <td>{JSON.stringify(event.metadata)}</td>
                <td>{new Date(event.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f9"
  },
  card: {
    width: "80%",
    maxWidth: "900px",
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },
  button: {
    padding: "10px 20px",
    marginRight: "10px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  refreshButton: {
    padding: "10px 20px",
    backgroundColor: "#2196F3",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  }
};

export default App;
