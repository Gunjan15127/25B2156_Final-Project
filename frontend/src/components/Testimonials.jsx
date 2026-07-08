function Testimonials() {
  const reviews = [
    {
      name: "Aarav Mehta",
      review:
        "Excellent doctors and friendly staff. The appointment process was seamless."
    },
    {
      name: "Priya Sharma",
      review:
        "Clean hospital, advanced equipment, and wonderful patient care."
    },
    {
      name: "Rohan Gupta",
      review:
        "One of the best healthcare experiences I've had. Highly recommended!"
    }
  ];

  return (
    <section>
      <h2 className="title">Patient Testimonials</h2>

      <div className="cards">
        {reviews.map((r, index) => (
          <div className="card" key={index}>
            ⭐⭐⭐⭐⭐

            <p style={{ margin: "20px 0" }}>{r.review}</p>

            <strong>{r.name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;