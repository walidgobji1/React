import { useState, useEffect } from "react";
import { getallEvents } from "../service/api";
import Event from "./Event";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getallEvents()
      .then((res) => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("❌ Could not connect to the server. Make sure json-server is running on port 3001.");
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  if (loading) return <p style={styles.msg}>Loading events...</p>;
  if (error) return <p style={{ ...styles.msg, color: "red" }}>{error}</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>All Events</h2>
      {events.length === 0 ? (
        <p style={styles.msg}>No events found. Add one!</p>
      ) : (
        <div style={styles.grid}>
          {events.map((event) => (
            <Event key={event.id} event={event} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "24px", maxWidth: "1100px", margin: "0 auto" },
  heading: { fontSize: "24px", marginBottom: "20px", color: "#2c3e50" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" },
  msg: { textAlign: "center", marginTop: "60px", fontSize: "16px", color: "#666" },
};

export default Events;
