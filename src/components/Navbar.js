/*import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#333", color: "white" }}>
      <h2>LMS</h2>
      <Link to="/" style={{ color: "white" }}>Home</Link>
    </nav>
  );
}

export default Navbar;*/

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>LEARNING MANAGEMENT SYSTEM</h2>

      <div style={styles.right}>
        <Link to="/" style={styles.link}>Home</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#333",
    color: "white",
    padding: "15px",
    position: "relative"
  },
  logo: {
    margin: 0
  },
  right: {
    position: "absolute",
    right: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none"
  }
};

export default Navbar;