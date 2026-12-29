import About from './components/About';
import Apps from './components/Apps';
import Contact from './components/Contact';
import DataPipeline from './components/DataPipeline';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Wave from './components/Wave';

export default function App() {
  return (
    <main>
      <Hero />
      <Wave curve="dip" to="light" clear />
      <About />
      <Wave curve="swell" to="dark" />
      <Skills />
      <Projects />
      <Wave curve="dip" to="light" />
      <Apps />
      <Wave curve="swell" to="dark" />
      <DataPipeline />
      <Wave curve="rise" to="light" />
      <Journey />
      <Wave curve="fall" to="dark" clear />
      <Contact />
    </main>
  );
}
