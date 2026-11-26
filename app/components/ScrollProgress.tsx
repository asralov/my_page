"use client";

import { motion, useScroll } from "framer-motion";
import useMotionPreference from "./useMotionPreference";

export default function ScrollProgress() {
  const reduceMotion = useMotionPreference();
  const { scrollYProgress } = useScroll();

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress"
      style={{ scaleX: scrollYProgress, transformOrigin: "left center" }}
    />
  );
}
