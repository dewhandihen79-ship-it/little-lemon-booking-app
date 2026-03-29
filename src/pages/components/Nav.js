import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🍋 Little Lemon</h2>

      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/menu" style={styles.link}>Menu</Link>
        <Link to="/booking" style={styles.link}>Book</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px",
    background: "#495e57",
    color: "white",
  },
  link: {
    marginLeft: "20px",
    color: "white",
    fontWeight: "bold",
    textDecoration: "none",
  },
  logo: {
    margin: 0,
  }
};

export default Nav;