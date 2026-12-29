import { Section } from "../hoc";
import Reveal from "./Reveal";
import { education } from "../constants";

const Education = () => (
  <Section id='education' eyebrow='Education' title='Where I studied'>
    <ol className='space-y-3'>
      {education.map((e, i) => (
        <Reveal
          as='li'
          key={e.institution}
          delay={i * 0.05}
          className={`card flex items-center gap-4 sm:gap-5 ${i === 0 ? "p-5 sm:p-6" : "px-5 py-4 sm:px-6"}`}
        >
          {/* Logos have white backgrounds, so they sit on a white tile to look intentional on the dark theme. */}
          <span className='grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 sm:h-[68px] sm:w-[68px]'>
            <img
              src={e.logo}
              alt={`${e.institution} logo`}
              loading='lazy'
              decoding='async'
              className='block max-h-full min-h-0 max-w-full min-w-0 object-contain'
            />
          </span>

          <div className='flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6'>
            <div>
              <h3 className={`font-semibold text-white ${i === 0 ? "text-[18px]" : "text-[16px]"}`}>{e.degree}</h3>
              <p className='mt-0.5 text-[15px] text-secondary'>{e.institution}</p>
            </div>
            <div className='shrink-0 sm:text-right'>
              <p className='font-mono text-[13px] text-muted'>{e.period}</p>
              {e.score && <p className='mt-0.5 text-[14px] font-medium text-accent-soft'>{e.score}</p>}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  </Section>
);

export default Education;
