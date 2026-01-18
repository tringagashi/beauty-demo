const images = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf4bUY4kAt5zJg9RCe3XKhOaaGoya9YKnEhg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9YueRA54-8REl5u2yk_GElOEr6E9YX5h46g&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ4tB3Np7eFOCjp6iG21Tx7QqLWWKDZ2Bj3A&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKh8z8k6FHuAtISH_RWS-HaYu94KjZSiWJmA&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXLTdKS0oe3_BPJKvigQ3I0hizp-YcSy9eGw&s",
  "https://www.byrdie.com/thmb/vXLqMlaq2BsbmcjDlSdFKT5uQXc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/the-best-makeup-brands-at-sephora-tout-55aafa6c9b3d43218b6c476119839954.jpg"
  
];

export default function Gallery() {
  return (
    <section id="gallery" style={styles.section}>
      <h1 style={styles.title}>Gallery</h1>
      <p style={styles.subtitle}>Real beauty studio inspiration</p>

      <div style={styles.grid}>
        {images.map((src, i) => (
          <img key={i} src={src} alt="Beauty" style={styles.img} />
        ))}
      </div>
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
    marginBottom: "40px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
    gap: "20px",
  },
  img: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "15px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  },
};
