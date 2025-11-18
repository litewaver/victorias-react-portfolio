import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Interests from "./components/Interests";
import Gallery from "./components/Gallery";
import Skills from "./components/Skills";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import '../src/index.css'
import '../src/App.css'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-emerald-100">
      <Navbar />

      <main className="px-4 md:px-10 pt-28 space-y-20">

        <Hero />

        <About />

        <Experience />

        <Interests />

        <Gallery />

        <Skills />

        <ContactForm />

      </main>

      <Footer />
    </div>
  );
}
