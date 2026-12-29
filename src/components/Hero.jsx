import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineMail, HiArrowRight } from "react-icons/hi";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { profile, socials, glance } from "../constants";

const iconLinks = [
  { label: "GitHub", href: socials.github, Icon: FaGithub },
  { label: "LinkedIn", href: socials.linkedin, Icon: FaLinkedin },
  { label: "LeetCode", href: socials.leetcode, Icon: SiLeetcode },
  { label: "Email", href: `mailto:${profile.email}`, Icon: HiOutlineMail },
];

const fade = (delay) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
});

const ScrollCue = () => (
  <a href='#about' aria-label='Scroll to About' className='absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block'>
    <span className='flex h-[52px] w-[30px] items-start justify-center rounded-full border-2 border-secondary/60 p-1.5 transition-colors hover:border-white'>
      <motion.span
        className='h-2.5 w-2.5 rounded-full bg-secondary'
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
  </a>
);

const Hero = () => (
  <section
    id='top'
    className='relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-24'
  >
    <div aria-hidden='true' className='hero-glow pointer-events-none absolute inset-0' />
    <div aria-hidden='true' className='grid-texture pointer-events-none absolute inset-0' />

    <div className={`${styles.container} relative grid items-center gap-14 lg:grid-cols-[1.35fr_1fr]`}>
      <div>
        <motion.p
          {...fade(0)}
          className='inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[13px] text-secondary'
        >
          <span className='h-1.5 w-1.5 rounded-full bg-emerald-400' aria-hidden='true' />
          {profile.role} at {profile.company} · {profile.location}
        </motion.p>

        <motion.h1
          {...fade(0.05)}
          className='mt-6 text-[40px] font-bold leading-[1.08] tracking-tight text-white xs:text-[48px] sm:text-[60px] lg:text-[68px]'
        >
          Hi, I'm <span className='text-accent-soft'>{profile.shortName}</span>.
        </motion.h1>

        <motion.p {...fade(0.1)} className='mt-6 max-w-xl text-[17px] leading-8 text-secondary'>
          {profile.intro}
        </motion.p>

        <motion.div {...fade(0.15)} className='mt-9 flex flex-wrap items-center gap-3'>
          <a href='#projects' className='btn-primary'>
            View projects <HiArrowRight aria-hidden='true' />
          </a>
          <a href={profile.resume} target='_blank' rel='noopener noreferrer' className='btn-ghost'>
            Résumé
          </a>
          <ul className='ml-1 flex items-center gap-1' aria-label='Profiles'>
            {iconLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={label}
                  title={label}
                  className='grid h-10 w-10 place-items-center rounded-lg text-secondary transition-colors hover:bg-white/[0.05] hover:text-white'
                >
                  <Icon size={19} aria-hidden='true' />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.aside {...fade(0.2)} aria-label='At a glance' className='card p-6 sm:p-7'>
        <p className='font-mono text-[12px] uppercase tracking-[0.18em] text-muted'>At a glance</p>
        <dl className='mt-5 divide-y divide-line'>
          {glance.map((item) => (
            <div key={item.label} className='grid gap-1 py-4 first:pt-0 last:pb-0'>
              <dt className='text-[12px] font-medium uppercase tracking-wider text-muted'>{item.label}</dt>
              <dd className='text-[15px] font-medium text-white'>{item.value}</dd>
              <dd className='text-[13px] text-secondary'>{item.sub}</dd>
            </div>
          ))}
        </dl>
      </motion.aside>
    </div>
    <ScrollCue />
  </section>
);

export default Hero;
