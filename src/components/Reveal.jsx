import { motion } from "framer-motion";

// Subtle fade-and-rise as an element enters the viewport. Runs once.
// Respects prefers-reduced-motion through the MotionConfig in App.jsx.
const Reveal = ({ children, delay = 0, className = "", as = "div", ...rest }) => {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      className={className}
      {...rest}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
};

export default Reveal;
