import React, { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { styles } from "../styles";
import { navLinks, profile } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = ["top", ...navLinks.map((l) => l.id)].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (id) =>
    `transition-colors duration-200 ${active === id ? "text-white" : "text-secondary hover:text-white"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open ? "border-b border-line bg-primary" : scrolled ? "border-b border-line bg-primary/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label='Primary' className={`${styles.container} flex h-16 items-center justify-between`}>
        <a href='#top' className='flex items-center gap-3' onClick={() => setOpen(false)}>
          <span
            aria-hidden='true'
            className='grid h-8 w-8 place-items-center rounded-lg border border-accent/50 bg-accent/10 font-mono text-[13px] font-medium text-accent-soft'
          >
            AS
          </span>
          <span className='text-[15px] font-semibold text-white'>{profile.name}</span>
        </a>

        <ul className='hidden items-center gap-7 text-[14px] font-medium md:flex'>
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a href={`#${nav.id}`} className={linkClass(nav.id)} aria-current={active === nav.id ? "true" : undefined}>
                {nav.title}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target='_blank' rel='noopener noreferrer' className='btn-ghost !px-4 !py-1.5 text-[14px]'>
              Résumé
            </a>
          </li>
        </ul>

        <button
          type='button'
          className='-mr-2 grid h-10 w-10 place-items-center rounded-lg text-white md:hidden'
          aria-expanded={open}
          aria-controls='mobile-menu'
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <HiX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
        </button>
      </nav>

      {open && (
        <div id='mobile-menu' className='border-t border-line md:hidden'>
          <ul className={`${styles.container} flex flex-col gap-1 py-4 text-[16px] font-medium`}>
            {navLinks.map((nav) => (
              <li key={nav.id}>
                <a href={`#${nav.id}`} className={`block rounded-md py-2.5 ${linkClass(nav.id)}`} onClick={() => setOpen(false)}>
                  {nav.title}
                </a>
              </li>
            ))}
            <li className='pt-2'>
              <a href={profile.resume} target='_blank' rel='noopener noreferrer' className='btn-ghost w-full'>
                Résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
