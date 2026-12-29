import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineMail } from "react-icons/hi";
import { styles } from "../styles";
import { profile, socials } from "../constants";

const links = [
  { label: "GitHub", href: socials.github, Icon: FaGithub },
  { label: "LinkedIn", href: socials.linkedin, Icon: FaLinkedin },
  { label: "LeetCode", href: socials.leetcode, Icon: SiLeetcode },
  { label: "X", href: socials.x, Icon: FaXTwitter },
  { label: "Email", href: `mailto:${profile.email}`, Icon: HiOutlineMail },
];

const Footer = () => (
  <footer className='border-t border-line'>
    <div className={`${styles.container} flex flex-col items-center justify-between gap-5 py-10 sm:flex-row`}>
      <p className='text-[14px] text-muted'>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className='flex items-center gap-1'>
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={label}
              title={label}
              className='grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors hover:bg-white/[0.05] hover:text-white'
            >
              <Icon size={17} aria-hidden='true' />
            </a>
          </li>
        ))}
      </ul>
      <a href='#top' className='text-[14px] text-muted transition-colors hover:text-white'>
        Back to top ↑
      </a>
    </div>
  </footer>
);

export default Footer;
