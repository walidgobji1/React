import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getallEvents } from "../service/api";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getallEvents(id)
      .then((res) => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p style={styles.msg}>Loading...</p>;
  if (notFound || !event) return <p style={{ ...styles.msg, color: "red" }}>Event does not exist</p>;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.back}>← Back to Events</Link>
      <div style={styles.card}>
        <img
          src={`/images/${event.img}`}
          alt={event.name}
          style={styles.img}
          onError={(e) => { e.target.src = "https://via.placeholder.com/700x300?text=Event"; }}
        />
        <div style={styles.body}>
          <h2 style={styles.title}>{event.name}</h2>
          <p style={styles.desc}>{event.description}</p>
          <div style={styles.details}>
            <div style={styles.detail}><strong>💰 Price</strong><span>{event.price} TND</span></div>
            <div style={styles.detail}><strong>🎟 Tickets</strong><span>{event.nbTickets}</span></div>
            <div style={styles.detail}><strong>👥 Participants</strong><span>{event.nbParticipants}</span></div>
            <div style={styles.detail}><strong>❤️ Liked</strong><span>{event.like ? "Yes" : "No"}</span></div>
          </div>
          <div style={styles.actions}>
            <Link to={`/update/${event.id}`} style={styles.updateBtn}>Update Event</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", maxWidth: "800px", margin: "0 auto" },
  back: { color: "#3498db", textDecoration: "none", fontSize: "14px" },
  card: { marginTop: "16px", border: "1px solid #ddd", borderRadius: "10px", overflow: "hidden", backgroundColor: "white" },
  img: { width: "100%", height: "300px", objectFit: "cover" },
  body: { padding: "24px" },
  title: { fontSize: "24px", color: "#2c3e50", marginBottom: "12px" },
  desc: { color: "#555", marginBottom: "20px", lineHeight: "1.6" },
  details: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" },
  detail: { backgroundColor: "#f8f9fa", padding: "12px", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "4px" },
  actions: { display: "flex", gap: "10px" },
  updateBtn: { backgroundColor: "#f39c12", color: "white", padding: "10px 20px", borderRadius: "6px", textDecoration: "none" },
  msg: { textAlign: "center", marginTop: "60px", fontSize: "18px" },
};

export default EventDetails;
