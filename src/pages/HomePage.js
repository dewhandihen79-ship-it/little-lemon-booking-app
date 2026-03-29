import { useNavigate } from "react-router-dom";
import Specials from "./components/Specials";
import Menu from "./components/Menu";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import Footer from "./components/Footer";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      {/* HERO */}
      <section style={styles.hero}>
        <h1>Little Lemon 🍋</h1>
        <p>Reserve your table for a special dining experience</p>
        <button style={styles.button} onClick={() => navigate("/booking")}>
          Reserve a Table
        </button>
      </section>

      <Specials />
      <Menu />
      <Testimonials />
      <About />
      <Footer />
    </div>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "80px",
    background: "#495e57",
    color: "white",
  },
  button: {
    background: "#f4ce14",
    border: "none",
    padding: "12px 24px",
    fontSize: "16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "20px",
  },
};

export default HomePage;