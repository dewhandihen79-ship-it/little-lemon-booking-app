function Testimonials() {
  const reviews = [
    { name: "Amina", text: "Amazing food and very friendly staff!" },
    { name: "David", text: "The booking process was simple and smooth." },
    { name: "Sara", text: "A beautiful restaurant with delicious dishes." },
  ];

  return (
    <section style={styles.container}>
      <h2>Testimonials</h2>
      <p>What our customers say about us.</p>

      <div style={styles.grid}>
        {reviews.map((review, index) => (
          <div key={index} style={styles.card}>
            <h3>{review.name}</h3>
            <p>{review.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap",
  },
  card: {
    width: "220px",
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
};

export default Testimonials;