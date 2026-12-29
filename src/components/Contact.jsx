import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineMail, HiOutlinePhone, HiOutlineGlobeAlt, HiChevronDown } from "react-icons/hi";
import { Section } from "../hoc";
import Reveal from "./Reveal";
import { Globe } from "./Ambient";
import { profile, socials } from "../constants";

const SERVICE_ID = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;
const emailjsConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const socialLinks = [
  { label: "LinkedIn", href: socials.linkedin, Icon: FaLinkedin },
  { label: "GitHub", href: socials.github, Icon: FaGithub },
  { label: "LeetCode", href: socials.leetcode, Icon: SiLeetcode },
  { label: "Portfolio", href: profile.website, Icon: HiOutlineGlobeAlt },
];

const inputClass =
  "w-full rounded-lg border border-line bg-primary/70 px-4 py-3 text-[15px] text-white placeholder:text-muted transition-colors focus:border-accent-soft/70 focus:outline-none";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Without EmailJS credentials, fall back to the visitor's mail app.
    if (!emailjsConfigured) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ state: "success", message: "Your email app should open with the message ready to send." });
      return;
    }

    setStatus({ state: "sending", message: "" });
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, to_name: profile.name, from_email: form.email, to_email: profile.email, message: form.message },
        PUBLIC_KEY,
      );
      setForm({ name: "", email: "", message: "" });
      setStatus({ state: "success", message: "Thank you. I'll get back to you soon." });
    } catch (error) {
      console.error(error);
      setStatus({ state: "error", message: `Couldn't send your message. Please email ${profile.email}.` });
    }
  };

  return (
    <form onSubmit={handleSubmit} className='grid gap-4 pt-5' aria-describedby='contact-status'>
      <div className='grid gap-4 sm:grid-cols-2'>
        <label className='grid gap-2'>
          <span className='text-[14px] font-medium text-white-100'>Name</span>
          <input
            required
            type='text'
            name='name'
            autoComplete='name'
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </label>
        <label className='grid gap-2'>
          <span className='text-[14px] font-medium text-white-100'>Email</span>
          <input
            required
            type='email'
            name='email'
            autoComplete='email'
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </label>
      </div>
      <label className='grid gap-2'>
        <span className='text-[14px] font-medium text-white-100'>Message</span>
        <textarea
          required
          rows={4}
          name='message'
          value={form.message}
          onChange={handleChange}
          className={`${inputClass} resize-y`}
        />
      </label>
      <div className='flex flex-wrap items-center gap-4'>
        <button type='submit' className='btn-primary disabled:opacity-60' disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p
          id='contact-status'
          role='status'
          aria-live='polite'
          className={`text-[14px] ${status.state === "error" ? "text-rose-300" : "text-emerald-300"}`}
        >
          {status.message}
        </p>
      </div>
    </form>
  );
};

const Contact = () => (
  <Section id='contact' eyebrow='Contact' title="Let's talk">
    <div className='grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]'>
      <Reveal className='card p-6 sm:p-8'>
        <div className='flex flex-col gap-6 md:flex-row md:items-center md:justify-between lg:flex-col lg:items-start'>
          <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6'>
            <a href={`mailto:${profile.email}`} className='btn-primary w-fit'>
              <HiOutlineMail aria-hidden='true' /> {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/-/g, "")}`}
              className='inline-flex items-center gap-2 text-[15px] text-secondary transition-colors hover:text-white'
            >
              <HiOutlinePhone aria-hidden='true' /> {profile.phone}
            </a>
          </div>
          <ul className='-ml-2 flex flex-wrap items-center gap-1 md:ml-0 lg:-ml-2' aria-label='Profiles'>
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={label}
                  title={label}
                  className='grid h-10 w-10 place-items-center rounded-lg text-secondary transition-colors hover:bg-white/[0.05] hover:text-white'
                >
                  <Icon size={19} aria-hidden='true' />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <details className='group mt-6 border-t border-line pt-5'>
          <summary className='flex w-fit cursor-pointer list-none items-center gap-2 text-[15px] font-medium text-white-100 transition-colors hover:text-white [&::-webkit-details-marker]:hidden'>
            Or send a message here
            <HiChevronDown aria-hidden='true' className='transition-transform group-open:rotate-180' />
          </summary>
          <ContactForm />
        </details>
      </Reveal>
      <Globe className='hidden h-[340px] cursor-grab active:cursor-grabbing lg:block' />
    </div>
  </Section>
);

export default Contact;
