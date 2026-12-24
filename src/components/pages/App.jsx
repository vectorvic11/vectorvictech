import Navbar from "../Navbar";
import Hero from "../Hero";
import Projects from "../Projects";
import Pricing from "../Pricing";
import Skills from "../Skills";
import About from "../About";
import Contact from "../Contact";
import Footer from "../Footer";
import '../App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Pricing />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;