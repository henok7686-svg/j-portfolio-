// src/App.jsx
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import About from "./sections/About";
import Contact from "./sections/Contact"; // Import our new block

function App() {
  return (
    <div className="bg-obsidian text-silver min-h-screen font-sans selection:bg-crimson selection:text-white">
      <Navbar />
      <Hero />
      <Work />
      <About />
      <Contact /> {/* Mount the Contact module */}
    </div>
  );
}

export default App;