export default function Home() {
  return (
    <section id="home" style={styles.section}>
      <h1 style={styles.title}>Elegant Websites for Beauty Businesses</h1>
      <p style={styles.subtitle}>
        Helping beauty studios grow online with modern, warm & professional websites
      </p>

      <button
        style={styles.btn}
        onClick={() =>
          document.getElementById("contact").scrollIntoView({ behavior: "smooth" })
        }
      >
        Contact Us
      </button>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Modern Design</h3>
          <p>Clean & elegant layout for beauty brands</p>
        </div>
        <div style={styles.card}>
          <h3>Mobile Friendly</h3>
          <p>Perfect on phone, tablet & desktop</p>
        </div>
        <div style={styles.card}>
          <h3>Easy Maintenance</h3>
          <p>Simple updates whenever you need</p>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    textAlign: "center",
    background: "#FFF3E0",
  },
  title: {
    fontSize: "2.8rem",
    color: "#6D4C41",
  },
  subtitle: {
    marginTop: "15px",
    fontSize: "1.2rem",
    color: "#8D6E63",
  },
  btn: {
    marginTop: "30px",
    padding: "12px 30px",
    background: "#E5989B",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  cards: {
    marginTop: "60px",
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
  card: {
    background: "#FFE0B2",
    padding: "30px",
    borderRadius: "15px",
    maxWidth: "250px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
  },
};
