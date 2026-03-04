import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEvent } from "../service/api";

function AddEvent() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    img: "",
    price: "",
    nbTickets: "",
    nbParticipants: "",
    like: false,
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addEvent({
        ...form,
        price: Number(form.price),
        nbTickets: Number(form.nbTickets),
        nbParticipants: Number(form.nbParticipants),
      });
      navigate("/");
    } catch {
      setError("Failed to add event. Is json-server running?");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Add New Event</h2>
      {error && <p style={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Event Name</label>
        <input style={styles.input} name="name" value={form.name} onChange={handleChange} required placeholder="Enter event name" />

        <label style={styles.label}>Description</label>
        <textarea style={styles.textarea} name="description" value={form.description} onChange={handleChange} required placeholder="Enter description" rows={3} />

        <label style={styles.label}>Image filename (e.g. event1.jpg)</label>
        <input style={styles.input} name="img" value={form.img} onChange={handleChange} placeholder="event1.jpg" />

        <div style={styles.row}>
          <div style={styles.col}>
            <label style={styles.label}>Price (TND)</label>
            <input style={styles.input} name="price" type="number" value={form.price} onChange={handleChange} required min="0" />
          </div>
          <div style={styles.col}>
            <label style={styles.label}>Number of Tickets</label>
            <input style={styles.input} name="nbTickets" type="number" value={form.nbTickets} onChange={handleChange} required min="0" />
          </div>
          <div style={styles.col}>
            <label style={styles.label}>Participants</label>
            <input style={styles.input} name="nbParticipants" type="number" value={form.nbParticipants} onChange={handleChange} required min="0" />
          </div>
        </div>

        <div style={styles.checkRow}>
          <input type="checkbox" name="like" checked={form.like} onChange={handleChange} id="like" />
          <label htmlFor="like"> Liked</label>
        </div>

        <button type="submit" style={styles.btn}>Add Event</button>
      </form>
    </div>
  );
}

const styles = {
  container: { padding: "24px", maxWidth: "640px", margin: "0 auto" },
  heading: { fontSize: "22px", color: "#2c3e50", marginBottom: "20px" },
  form: { backgroundColor: "white", padding: "24px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", gap: "12px" },
  label: { fontWeight: "600", fontSize: "14px", color: "#444" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "14px", width: "100%", boxSizing: "border-box" },
  textarea: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "14px", resize: "vertical", width: "100%", boxSizing: "border-box" },
  row: { display: "flex", gap: "12px" },
  col: { flex: 1, display: "flex", flexDirection: "column", gap: "4px" },
  checkRow: { display: "flex", alignItems: "center", gap: "8px" },
  btn: { backgroundColor: "#27ae60", color: "white", border: "none", padding: "12px", borderRadius: "6px", fontSize: "16px", cursor: "pointer", fontWeight: "bold" },
  error: { color: "red", marginBottom: "12px" },
};

export default AddEvent;
