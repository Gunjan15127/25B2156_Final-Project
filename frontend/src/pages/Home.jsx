import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import Departments from "../components/Departments";
import Doctors from "../components/Doctors";
import Statistics from "../components/Statistics";
import Testimonials from "../components/Testimonials";
import Emergency from "../components/Emergency";
import Footer from "../components/Footer";
import EmergencyBanner from "../components/EmergencyBanner";


function Home() {
  return (
    <>
    <EmergencyBanner />
  <Navbar />
  <Hero />
  <WhyChooseUs />
  <Departments />
  <Doctors />
  <Statistics />
  <Testimonials />
  <Emergency />
  <Footer />
</>
  );
}

export default Home;

// import Navbar from "../components/Navbar";

// function Home() {
//   return (
//     <>
//       <Navbar />
//     </>
//   );
// }

// export default Home;