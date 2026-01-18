export default function Services() {
  return (
    <section id="services" style={styles.section}>
      <h1 style={styles.title}>Our Services</h1>
      <p style={styles.subtitle}>Professional web solutions for beauty businesses</p>

      <div style={styles.grid}>
        {["Website Design", "Responsive Design", "SEO Optimization", "Maintenance"].map(
          (service, i) => (
            <div key={i} style={styles.card}>
              <h3>{service}</h3>
              <p>High quality service tailored for your brand</p>
            </div>
          )
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 20px",
    textAlign: "center",
    background: "#FFF3E0",
  },
  title: {
    fontSize: "2.4rem",
    color: "#6D4C41",
  },
  subtitle: {
    color: "#8D6E63",
    marginBottom: "50px",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "30px",
  },
  card: {
    background: "#FFE0B2",
    padding: "25px",
    borderRadius: "15px",
    width: "250px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
  },
};
