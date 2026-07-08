import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/appointment.css";

function BookAppointment() {
  const [doctors, setDoctors] = useState([]);

  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    patient_name: "",
    email: "",
    phone: "",
    doctor: "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
  });

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_BASE_URL}/api/doctors/`)
      .then((res) => setDoctors(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/appointments/`,
        formData
      );

      setShowSuccess(true);

      setFormData({
        patient_name: "",
        email: "",
        phone: "",
        doctor: "",
        appointment_date: "",
        appointment_time: "",
        reason: "",
      });

    } catch (err) {
      console.log(err);
      alert("Booking Failed");
    }
  };

  return (
  <div className="appointment-page">

    <div className="appointment-card">

      <h1>Book an Appointment</h1>

      <p>
        Schedule a consultation with our experienced specialists at
        <strong> Singlu Healthcare</strong>.
      </p>

      <form onSubmit={handleSubmit} className="appointment-form">

        <input
          name="patient_name"
          placeholder="Full Name"
          value={formData.patient_name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
          required
        >
          <option value="">Select Doctor</option>

          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="appointment_date"
          value={formData.appointment_date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="appointment_time"
          value={formData.appointment_time}
          onChange={handleChange}
          required
        />

        <textarea
          rows="5"
          name="reason"
          placeholder="Reason for Visit"
          value={formData.reason}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Book Appointment
        </button>

      </form>

      {
showSuccess && (

<div className="success-overlay">

    <div className="success-modal">

        <div className="success-icon">
            ✅
        </div>

        <h2>Appointment Confirmed!</h2>

        <p>

            Thank you for choosing
            <strong> Singlu Healthcare</strong>.

            <br /><br />

            Your appointment request has been
            received successfully.

            <br /><br />

            Our team will contact you shortly to
            confirm your appointment.

        </p>

        <button
            onClick={() => setShowSuccess(false)}
        >
            OK
        </button>

    </div>

</div>

)
}

    </div>

  </div>
);
}

export default BookAppointment;