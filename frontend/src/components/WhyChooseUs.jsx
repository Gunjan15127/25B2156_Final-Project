import { FaUserMd, FaAmbulance, FaHeartbeat, FaHospital } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaUserMd size={40} color="#0f4c81" />,
      title: "Expert Doctors",
      desc: "Highly experienced specialists dedicated to exceptional patient care."
    },
    {
      icon: <FaAmbulance size={40} color="#0f4c81" />,
      title: "24/7 Emergency",
      desc: "Emergency medical support available round the clock."
    },
    {
      icon: <FaHeartbeat size={40} color="#0f4c81" />,
      title: "Advanced Care",
      desc: "Modern equipment with world-class healthcare facilities."
    },
    {
      icon: <FaHospital size={40} color="#0f4c81" />,
      title: "Trusted Hospital",
      desc: "Serving thousands of happy patients with compassion."
    }
  ];

  return (
    <section>
      <h2 className="title">Why Choose Singlu Healthcare?</h2>

      <div className="cards">
        {features.map((item, index) => (
          <div className="card" key={index}>
            {item.icon}
            <h3 style={{ margin: "20px 0" }}>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;