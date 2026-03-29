function Specials() {
  const specials = [
    {
      name: "Greek Salad",
      desc: "Fresh salad with feta cheese, olives, and vegetables.",
      price: "$12.99",
    },
    {
      name: "Bruschetta",
      desc: "Grilled bread with garlic, tomatoes, and herbs.",
      price: "$8.99",
    },
    {
      name: "Lemon Dessert",
      desc: "Sweet and sour traditional dessert with lemon flavor.",
      price: "$6.99",
    },
  ];

  return (
    <section style={styles.container}>
      <h2>Specials</h2>
      <p>Check out this week's specials!</p>

      <div style={styles.grid}>
        {specials.map((item, index) => (
          <div key={index} style={styles.card}>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <strong>{item.price}</strong>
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

export default Specials;