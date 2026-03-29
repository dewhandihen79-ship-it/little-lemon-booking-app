function About() {
  return (
    <section style={styles.container}>
      <h2>About Little Lemon</h2>
      <p style={styles.text}>
        Little Lemon is a family-owned Mediterranean restaurant focused on
        fresh ingredients, traditional recipes, and a welcoming dining
        experience for everyone.
      </p>
    </section>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  text: {
    maxWidth: "700px",
    margin: "0 auto",
    lineHeight: "1.6",
  },
};

export default About;