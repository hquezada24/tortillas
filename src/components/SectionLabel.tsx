"use client";
import { motion } from "motion/react";
import { fadeUp } from "@/lib/animation";

const SectionLabel: React.FC<{
  children: React.ReactNode;
  accent?: "green" | "brown";
}> = ({ children, accent = "green" }) => {
  const styles =
    accent === "green"
      ? "bg-[#EBF5EE] text-[#2D7A45]"
      : "bg-[#F5EDD9] text-[#C4854A]";
  return (
    <motion.span
      variants={fadeUp}
      className={`inline-block ${styles} text-xs font-bold uppercase tracking-[0.15em] px-4 py-2 rounded-full mb-5`}
    >
      {children}
    </motion.span>
  );
};

export default SectionLabel;
