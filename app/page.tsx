import Menu from './components/Menu/Menu';
import Welcome from './components/Welcome/Welcome';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Hobbies from './components/Hobbies/Hobbies';
import Contact from './components/Contacts/Contact';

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