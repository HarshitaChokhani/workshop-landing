import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import WorkshopDetails from "./components/WorkshopDetails.jsx";
import LearningOutcomes from "./components/LearningOutcomes.jsx";
import FAQ from "./components/FAQ.jsx";
import RegistrationForm from "./components/RegistrationForm.jsx";
import Footer from "./components/Footer.jsx";

// Main app. Each section of the landing page is its own component
// so the file stays small and easy to read.
function App() {
  return (
    <div className="bg-white">
      <Navbar />
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
      <FAQ />
      <RegistrationForm />
      <Footer />
    </div>
  );
}

export default App;
