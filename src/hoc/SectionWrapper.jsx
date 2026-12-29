import { styles } from "../styles";
import Reveal from "../components/Reveal";

/**
 * Standard page section: anchor id, eyebrow label, heading and optional intro.
 * Children animate in individually (see Reveal), so tall sections on small
 * screens never stay hidden waiting for a viewport threshold.
 */
export const Section = ({ id, eyebrow, title, intro, children, className = "" }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className={`${styles.section} ${className}`}>
    <div className={styles.container}>
      <Reveal>
        {eyebrow && <p className='eyebrow'>{eyebrow}</p>}
        <h2 id={`${id}-heading`} className={`${styles.sectionHeadText} mt-3`}>
          {title}
        </h2>
        {intro && <p className={styles.sectionSubText}>{intro}</p>}
      </Reveal>
      <div className='mt-12'>{children}</div>
    </div>
  </section>
);

// Original HOC signature, kept for compatibility with older components.
const SectionWrapper = (Component, idName) =>
  function HOC() {
    return (
      <section id={idName} className={`${styles.section}`}>
        <div className={styles.container}>
          <Component />
        </div>
      </section>
    );
  };

export default SectionWrapper;
