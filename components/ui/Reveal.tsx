"use client";

import { motion } from "motion/react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

const Reveal = ({
  children,
  className = "",
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
  triggerOnce = true,
}: RevealProps) => {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      className={className}
      viewport={{ amount: threshold, margin: rootMargin, once: triggerOnce }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
