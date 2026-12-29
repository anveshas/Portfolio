import { Section } from "../hoc";
import Reveal from "./Reveal";
import { about } from "../constants";

const About = () => (
  <Section id='about' eyebrow='About' title='Software engineer'>
    <Reveal>
      <p className='max-w-3xl text-[17px] leading-8 text-secondary'>{about}</p>
    </Reveal>
  </Section>
);

export default About;
