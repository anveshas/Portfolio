import { Section } from "../hoc";
import Reveal from "./Reveal";
import { achievements, community } from "../constants";

const Achievements = () => (
  <Section id='achievements' eyebrow='Achievements' title='Problem solving & competitions'>
    <ul className='grid gap-4 md:grid-cols-3'>
      {achievements.map((a, i) => (
        <Reveal as='li' key={a.title} delay={i * 0.05} className='card flex flex-col p-6'>
          <p className='text-[30px] font-semibold tracking-tight text-accent-soft'>{a.metric}</p>
          <h3 className='mt-2 text-[16px] font-semibold text-white'>{a.title}</h3>
          {a.description && <p className='mt-1.5 text-[14px] leading-6 text-secondary'>{a.description}</p>}
          {a.links && (
            <ul className='mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-[14px]'>
              {a.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target='_blank' rel='noopener noreferrer' className='link-underline text-white-100'>
                    {l.label}
                    <span className='sr-only'> profile (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      ))}
    </ul>
    <Reveal className='mt-8'>
      <h3 className='font-mono text-[11px] uppercase tracking-[0.18em] text-muted'>Campus</h3>
      <ul className='mt-3 space-y-2'>
        {community.map((c) => (
          <li key={c} className='relative pl-4 text-[14.5px] leading-7 text-secondary'>
            <span aria-hidden='true' className='absolute left-0 top-[12px] h-1 w-1 rounded-full bg-muted' />
            {c}
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default Achievements;
