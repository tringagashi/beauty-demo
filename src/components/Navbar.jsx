export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>BeautyStudio</h2>
      <ul style={styles.ul}>
        <li style={styles.li} onClick={() => scrollTo("home")}>Home</li>
        <li style={styles.li} onClick={() => scrollTo("services")}>Services</li>
        <li style={styles.li} onClick={() => scrollTo("gallery")}>Gallery</li>
        <li style={styles.li} onClick={() => scrollTo("contact")}>Contact</li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 50px",
    background: "#D98880",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },
  logo: {
    color: "#fff",
  },
  ul: {
    display: "flex",
    gap: "25px",
    listStyle: "none",
    margin: 0,
  },
  li: {
    cursor: "pointer",
    color: "#fff",
    fontWeight: "500",
  },
};
