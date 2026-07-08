import { useEffect, useState } from "react";
import axios from "axios";

function Departments() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_BASE_URL}/api/departments/`)
      .then((res) => setDepartments(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section
      id="departments"
      style={{
        padding: "60px",
        textAlign: "center",
        background: "#f8fbff",
      }}
>
      <h2
        style={{
          color: "#0f4c81",
          marginBottom: "40px",
          fontSize: "40px",
        }}
      >
        Our Departments
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {departments.map((dept) => (
          <div
            key={dept.id}
            style={{
              width: "250px",
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{dept.name}</h3>
            <p>{dept.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Departments;