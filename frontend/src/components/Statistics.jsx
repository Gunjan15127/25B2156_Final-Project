function Statistics() {
  const stats = [
    { number: "100+", text: "Doctors" },
    { number: "25+", text: "Departments" },
    { number: "50K+", text: "Happy Patients" },
    { number: "15+", text: "Years of Excellence" },
  ];

  return (
    <section style={{ background: "#0f4c81", color: "white" }}>
      <h2 className="title" style={{ color: "white" }}>
        Hospital Statistics
      </h2>

      <div className="cards">
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              textAlign: "center",
              padding: "30px",
            }}
          >
            <h1 style={{ fontSize: "55px" }}>{item.number}</h1>
            <h3>{item.text}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Statistics;