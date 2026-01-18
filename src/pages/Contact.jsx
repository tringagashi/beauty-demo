export default function Contact() {
  return (
    <section id="contact" style={styles.section}>
      <h1 style={styles.title}>Contact Us</h1>
      <p style={styles.subtitle}>Let’s work together</p>

      <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
        <input style={styles.input} placeholder="Your Name" required />
        <input style={styles.input} type="email" placeholder="Your Email" required />
        <textarea style={styles.textarea} placeholder="Message" required />
        <button style={styles.btn}>Send Message</button>
      </form>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 20px",
    background: "#FFF3E0",
    textAlign: "center",
  },
  title: {
    fontSize: "2.4rem",
    color: "#6D4C41",
  },
  subtitle: {
    color: "#8D6E63",
    marginBottom: "30px",
  },
  form: {
    maxWidth: "400px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    minHeight: "120px",
  },
  btn: {
    padding: "12px",
    background: "#E5989B",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
  },
};
