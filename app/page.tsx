import Menu from './components/Menu';
import Welcome from './components/Welcome';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';

export default function Home() {
  return (
    <div className="app-container">
      <Menu />

      <main className="main-content">
        <section id="welcome" className="section section-welcome">
          <Welcome />
        </section>

        <section id="about" className="section section-about">
          <About />
        </section>

        <section id="projects" className="section section-projects">
          <Projects />
        </section>

        <section id="skills" className="section section-skills">
          <Skills />
        </section>

        <section id="hobbies" className="section section-hobbies">
          <Hobbies />
        </section>

        <section id="contact" className="section section-contact">
          <Contact />
        </section>
      </main>

      <footer className="footer">
        ©2026 Laolou Ravon Laforest
      </footer>
    </div>
  );
}