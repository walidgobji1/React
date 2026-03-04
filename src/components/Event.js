import { Link, useNavigate } from "react-router-dom";
import { deleteEvent } from "../service/api";

function Event({ event, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (window.confirm(`Delete "${event.name}"?`)) {
      await deleteEvent(event.id);
      onDelete(event.id);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.imgWrapper}>
        <img
          src={`/images/${event.img}`}
          alt={event.name}
          style={styles.img}
          onError={(e) => { e.target.src = "https://via.placeholder.com/300x160?text=Event"; }}
        />
      </div>
      <div style={styles.body}>
        <h3 style={styles.title}>{event.name}</h3>
        <p style={styles.desc}>{event.description}</p>
        <div style={styles.info}>
          <span>💰 {event.price} TND</span>
          <span>🎟 {event.nbTickets} tickets</span>
          <span>👥 {event.nbParticipants} participants</span>
        </div>
        <div style={styles.actions}>
          <Link to={`/event/${event.id}`} style={styles.detailBtn}>Details</Link>
          <Link to={`/update/${event.id}`} style={styles.updateBtn}>Update Event</Link>
          <button onClick={handleDelete} style={styles.deleteBtn}>Delete Event</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "white",
    transition: "transform 0.2s",
  },
  imgWrapper: { height: "160px", overflow: "hidden" },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  body: { padding: "16px" },
  title: { margin: "0 0 8px", fontSize: "16px", fontWeight: "bold", color: "#2c3e50" },
  desc: { fontSize: "13px", color: "#666", marginBottom: "12px" },
  info: { display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "12px", color: "#555", marginBottom: "14px" },
  actions: { display: "flex", gap: "8px", flexWrap: "wrap" },
  detailBtn: { backgroundColor: "#3498db", color: "white", padding: "6px 12px", borderRadius: "5px", textDecoration: "none", fontSize: "13px" },
  updateBtn: { backgroundColor: "#f39c12", color: "white", padding: "6px 12px", borderRadius: "5px", textDecoration: "none", fontSize: "13px" },
  deleteBtn: { backgroundColor: "#e74c3c", color: "white", padding: "6px 12px", borderRadius: "5px", border: "none", cursor: "pointer", fontSize: "13px" },
};

export default Event;
