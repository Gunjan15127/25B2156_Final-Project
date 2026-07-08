import { useState } from "react";

function DoctorModal({ doctor, onClose }) {

const [selectedDoctor, setSelectedDoctor] = useState(null);

  if (!doctor) return null;

  return (

    

    <div className="modal-overlay" onClick={onClose}>
      <div
        className="doctor-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <div className="doctor-avatar">
          👨‍⚕️
        </div>

        <h2>{doctor.name}</h2>

        <h3>{doctor.specialization}</h3>

        <div className="stars">
          ⭐⭐⭐⭐⭐
        </div>

        <div className="doctor-info">

          <p>
            <strong>Qualification</strong>
            <br />
            {doctor.qualification}
          </p>

          <p>
            <strong>Experience</strong>
            <br />
            {doctor.experience} Years
          </p>

          <p>
            <strong>Consultation Fee</strong>
            <br />
            ₹{doctor.consultation_fee}
          </p>

          <p>
            <strong>Status</strong>
            <br />
            🟢 Available Today
          </p>

          <p>
            <strong>Timings</strong>
            <br />
            9:00 AM – 5:00 PM
          </p>

        </div>

        <button
          className="book-btn"
          onClick={() => {
            window.location.href = "/appointment";
          }}
        >
          Book Appointment
        </button>

      </div>
    </div>
  );
}

export default DoctorModal;