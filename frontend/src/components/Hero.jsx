import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import "./../styles/hero.css";
import EmergencyBanner from "../components/EmergencyBanner";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">

      <div className="hero-left">

        <span className="hero-badge">
          🏥 India's Trusted Healthcare Partner
        </span>

        <h1 className="hero-brand">
    Singlu Healthcare
</h1>

<h2 className="hero-title">
    Trusted Care.<br />
    <span>Advanced Medicine.</span><br />
    Compassionate Service.
</h2>

        <p>
  Welcome to <span className="brand-name">Singlu Healthcare</span> —
  where experienced specialists, cutting-edge technology, and
  compassionate treatment come together to deliver exceptional
  healthcare for you and your family.
</p>

        <div className="hero-features">

          <div className="feature">
            <FaCheckCircle color="#10B981" />
            <span>24×7 Emergency Care</span>
          </div>

          <div className="feature">
            <FaCheckCircle color="#10B981" />
            <span>50+ Expert Doctors</span>
          </div>

          <div className="feature">
            <FaCheckCircle color="#10B981" />
            <span>10+ Departments</span>
          </div>

          <div className="feature">
            <FaCheckCircle color="#10B981" />
            <span>NABH Certified</span>
          </div>

        </div>

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() => navigate("/appointment")}
          >
            Book Appointment
          </button>

          <button
            className="secondary-btn"
            onClick={() =>
              document
                .getElementById("doctors")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Doctors
          </button>

        </div>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900"
          alt="Doctor"
        />

      </div>

    </section>
  );
}

export default Hero;