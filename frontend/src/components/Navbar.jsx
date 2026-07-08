import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 8%",
        background: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 5px 20px rgba(0,0,0,.08)"
      }}
    >
      <h2 style={{ color: "#0f4c81" }}>
        🏥 Singlu Healthcare
      </h2>

      <div
        style={{
          display: "flex",
          gap: "35px",
          fontWeight: "500"
        }}
      >
        <Link to="/">Home</Link>

        <a href="/#departments">Departments</a>

        <a href="/#doctors">Doctors</a>

        <Link to="/appointment">Appointments</Link>

        <a href="/#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;