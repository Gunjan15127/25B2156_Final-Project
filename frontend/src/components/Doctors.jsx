import { useEffect, useState } from "react";
import axios from "axios";
import DoctorModal from "./DoctorModal";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_BASE_URL}/api/doctors/`)
      .then((res) => setDoctors(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section
    id="doctors"
      style={{
        padding: "60px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: "#0f4c81",
          marginBottom: "40px",
          fontSize: "40px",
        }}
      >
        Meet Our Specialists
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
        }}
      >
        {doctors.map((doctor) => (
          <div
    key={doctor.id}
    onClick={() => setSelectedDoctor(doctor)}
    style={{
        cursor: "pointer",
        width: "280px",
        background: "white",
        borderRadius: "15px",
        padding: "20px",
        boxShadow: "0 5px 20px rgba(0,0,0,.1)"
    }}
>
            <h3>{doctor.name}</h3>

            <p>
              <strong>{doctor.specialization}</strong>
            </p>

            <p>{doctor.qualification}</p>

            <p>{doctor.experience} Years Experience</p>

            <h4>₹{doctor.consultation_fee}</h4>

          </div>
        ))}
      </div>
      <DoctorModal
    doctor={selectedDoctor}
    onClose={() => setSelectedDoctor(null)}
/>
    </section>
    
  );
}

export default Doctors;