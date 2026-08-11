"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "header" | "footer";
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
};

const motionTags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
} as const;

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
}: SectionRevealProps) {
  const reduceMotion = useReducedMotion();
  const a11y = {
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
  };

  if (reduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...a11y}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motionTags[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -40px 0px" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...a11y}
    >
      {children}
    </MotionTag>
  );
}
