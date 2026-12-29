import { MotionConfig } from "framer-motion";
import { About, Achievements, Contact, Education, Experience, Footer, Hero, Navbar, Tech, Works } from "./components";
import { StarBackground, useCardSpotlight } from "./components/Ambient";

const App = () => {
  useCardSpotlight();
  return (
    <MotionConfig reducedMotion='user'>
      <StarBackground />
      <a
        href='#main'
        className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-white'
      >
        Skip to content
      </a>
      <Navbar />
      <main id='main'>
        <Hero />
        <About />
        <Works />
        <Experience />
        <Tech />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default App;
