function Menu() {
  const menuItems = [
    {
      name: "Greek Salad",
      price: "$12.99",
      desc: "Fresh salad with feta cheese and olives",
    },
    {
      name: "Bruschetta",
      price: "$8.99",
      desc: "Grilled bread with garlic and tomatoes",
    },
    {
      name: "Lemon Dessert",
      price: "$6.99",
      desc: "Sweet and sour traditional dessert",
    },
  ];

  return (
    <section style={styles.container}>
      <h2>Menu</h2>
      <p>Explore our delicious dishes</p>

      <div style={styles.grid}>
        {menuItems.map((item, index) => (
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
    padding: "20px",
    borderRadius: "10px",
    background: "#fff",
    width: "200px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
};

export default Menu;