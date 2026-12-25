import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./sections/Hero/Hero.jsx";
import Services from "./sections/Services/Services.jsx";
import About from "./sections/About/About.jsx";
import WhyChooseUs from "./sections/WhyChooseUs/WhyChooseUs.jsx";
import Footer from "./components/Footer/Footer.jsx";
import ScheduleBanner from "./sections/ScheduleBanner/ScheduleBanner.jsx";
import Testimonials from "./sections/Testimonials/Testimonials.jsx";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <ScheduleBanner />
      <Footer />
    </div>
  );
}

export default App;
