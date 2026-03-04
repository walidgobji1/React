import { Link } from "react-router-dom";

function NavigationBar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🎉 Events App</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Events</Link>
        <Link to="/add" style={styles.addBtn}>+ Add New Event</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#2c3e50",
    padding: "12px 24px",
    color: "white",
  },
  brand: {
    color: "white",
    textDecoration: "none",
    fontSize: "20px",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  },
  addBtn: {
    backgroundColor: "#27ae60",
    color: "white",
    padding: "8px 16px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "14px",
  },
};

export default NavigationBar;
