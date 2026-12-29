import { FaGithub } from "react-icons/fa";
import { HiArrowRight, HiArrowDown, HiOutlineExternalLink } from "react-icons/hi";
import { Section } from "../hoc";
import Reveal from "./Reveal";
import RichText from "./RichText";
import { projects, otherProjects } from "../constants";

const statusStyles = {
  live: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  code: "border-line bg-white/[0.04] text-secondary",
  local: "border-amber-300/30 bg-amber-300/10 text-amber-200",
};

// Architecture strip: request flow through the system's components.
const FlowDiagram = ({ flow, note, name }) => (
  <figure className='rounded-xl border border-line bg-primary/60 p-4 sm:p-5'>
    <figcaption className='mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted'>
      Architecture
    </figcaption>
    <ol className='flex flex-col items-stretch gap-1.5 md:flex-row md:items-center md:gap-2' aria-label={`${name} request flow`}>
      {flow.map((node, i) => (
        <li key={node.name} className='flex flex-col items-center gap-1.5 md:flex-1 md:flex-row md:gap-2'>
          <div className='flex w-full items-baseline justify-between gap-3 rounded-lg border border-accent/25 bg-accent/[0.06] px-3 py-2 md:block md:py-2.5 md:text-center'>
            <p className='text-[13px] font-semibold text-white'>{node.name}</p>
            <p className='text-right text-[12px] text-secondary md:mt-0.5 md:text-center'>{node.detail}</p>
          </div>
          {i < flow.length - 1 && (
            <>
              <HiArrowRight aria-hidden='true' className='hidden shrink-0 text-accent-soft md:block' />
              <HiArrowDown aria-hidden='true' size={12} className='shrink-0 text-accent-soft md:hidden' />
            </>
          )}
        </li>
      ))}
    </ol>
    {note && <p className='mt-4 text-[13px] text-muted'>{note}</p>}
  </figure>
);

const ProjectCard = ({ project, index }) => {
  const { name, tagline, summary, status, flow, flowNote, features, tech, links, note } = project;
  return (
    <Reveal as='article' delay={index * 0.04} className='card p-6 sm:p-8' aria-labelledby={`project-${name}`}>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
        <div>
          <p className='font-mono text-[12px] text-muted'>0{index + 1}</p>
          <h3 id={`project-${name}`} className='mt-1 text-[24px] font-semibold tracking-tight text-white'>
            {name}
          </h3>
          <p className='text-[15px] text-accent-soft'>{tagline}</p>
        </div>
        <span className={`inline-flex w-fit items-center rounded-full border px-3 py-1 text-[12px] font-medium ${statusStyles[status.kind]}`}>
          {status.label}
        </span>
      </div>

      <p className='mt-3 max-w-3xl text-[15px] leading-7 text-secondary'>{summary}</p>

      {flow && (
        <div className='mt-6'>
          <FlowDiagram flow={flow} note={flowNote} name={name} />
        </div>
      )}

      <div className='mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]'>
        <div>
          <h4 className='font-mono text-[11px] uppercase tracking-[0.18em] text-muted'>Highlights</h4>
          <ul className='mt-3 space-y-2.5'>
            {features.map((f) => (
              <li key={f} className='relative pl-4 text-[14.5px] leading-7 text-secondary'>
                <span aria-hidden='true' className='absolute left-0 top-[12px] h-1 w-1 rounded-full bg-accent-soft' />
                <RichText text={f} />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className='font-mono text-[11px] uppercase tracking-[0.18em] text-muted'>Tech stack</h4>
          <ul className='mt-3 flex flex-wrap gap-2'>
            {tech.map((t) => (
              <li key={t} className='chip'>
                {t}
              </li>
            ))}
          </ul>
          {note && <p className='mt-5 border-l-2 border-line pl-3 text-[13px] leading-6 text-muted'>{note}</p>}
        </div>
      </div>

      <div className='mt-7 flex flex-wrap gap-3 border-t border-line pt-6'>
        <a href={links.github} target='_blank' rel='noopener noreferrer' className='btn-ghost !py-2 text-[14px]'>
          <FaGithub aria-hidden='true' /> Source code
          <span className='sr-only'> for {name} (opens in a new tab)</span>
        </a>
        {links.demo && (
          <a href={links.demo} target='_blank' rel='noopener noreferrer' className='btn-primary !py-2 text-[14px]'>
            <HiOutlineExternalLink aria-hidden='true' /> Live demo
            <span className='sr-only'> of {name} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </Reveal>
  );
};

const Works = () => (
  <Section
    id='projects'
    eyebrow='Projects'
    title='Featured work'
    intro='Personal projects I designed and built.'
  >
    <div className='space-y-6'>
      {projects.map((project, index) => (
        <ProjectCard key={project.name} project={project} index={index} />
      ))}
    </div>

    <Reveal className='mt-16'>
      <h3 className='text-[18px] font-semibold text-white'>More projects</h3>
      <ul className='mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {otherProjects.map((p) => (
          <li key={p.name}>
            <a
              href={p.github}
              target='_blank'
              rel='noopener noreferrer'
              className='card group flex h-full flex-col p-5 transition-colors hover:border-accent/40'
            >
              <span className='flex items-center justify-between gap-3'>
                <span className='text-[16px] font-semibold text-white'>{p.name}</span>
                <FaGithub aria-hidden='true' className='text-muted transition-colors group-hover:text-white' />
              </span>
              <span className='mt-1.5 text-[14px] leading-6 text-secondary'>{p.description}</span>
              <span className='mt-3 font-mono text-[12px] text-muted'>{p.tech.join(" · ")}</span>
              <span className='sr-only'> (source on GitHub, opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default Works;
