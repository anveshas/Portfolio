import { Section } from "../hoc";
import Reveal from "./Reveal";
import RichText from "./RichText";
import { experiences } from "../constants";

const Role = ({ role, isLast }) => (
  <li className='relative pl-7'>
    {/* timeline rail + node */}
    <span aria-hidden='true' className='absolute left-0 top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-primary' />
    {!isLast && <span aria-hidden='true' className='absolute left-[4px] top-6 bottom-[-28px] w-px bg-line' />}

    <div className='flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4'>
      <h4 className='text-[17px] font-semibold text-white'>{role.title}</h4>
      <p className='font-mono text-[13px] text-muted'>
        <time>{role.period}</time>
      </p>
    </div>

    <ul className='mt-3 space-y-2.5'>
      {role.points.map((point) => (
        <li key={point.slice(0, 32)} className='relative pl-4 text-[15px] leading-7 text-secondary'>
          <span aria-hidden='true' className='absolute left-0 top-[13px] h-1 w-1 rounded-full bg-muted' />
          <RichText text={point} />
        </li>
      ))}
    </ul>

    {role.tech?.length > 0 && (
      <ul className='mt-4 flex flex-wrap gap-2' aria-label={`Technologies used as ${role.title}`}>
        {role.tech.map((t) => (
          <li key={t} className='chip'>
            {t}
          </li>
        ))}
      </ul>
    )}
  </li>
);

const Experience = () => (
  <Section id='experience' eyebrow='Experience' title='Where I have worked'>
    <ol className='space-y-6'>
      {experiences.map((exp, i) => (
        <Reveal as='li' key={exp.company} delay={i * 0.05} className='card p-6 sm:p-8'>
          <div className='grid gap-8 md:grid-cols-[200px_1fr]'>
            <div className='flex items-start gap-4 md:flex-col md:gap-3'>
              <span
                aria-hidden='true'
                className='grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.04] text-[17px] font-semibold text-white'
              >
                {exp.monogram}
              </span>
              <div>
                <h3 className='text-[20px] font-semibold text-white'>{exp.company}</h3>
                {exp.location && <p className='text-[14px] text-secondary'>{exp.location}</p>}
                <p className='mt-1 font-mono text-[12px] text-muted'>{exp.period}</p>
              </div>
            </div>

            <ol className='space-y-8'>
              {exp.roles.map((role, j) => (
                <Role key={role.title} role={role} isLast={j === exp.roles.length - 1} />
              ))}
            </ol>
          </div>
        </Reveal>
      ))}
    </ol>
  </Section>
);

export default Experience;
