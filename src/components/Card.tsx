"use client";
import { motion } from "motion/react";

const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}> = ({ children, className = "", hover = true }) => (
  <motion.div
    whileHover={
      hover ? { y: -5, boxShadow: "0 24px 48px rgba(44,24,16,0.10)" } : {}
    }
    transition={{ duration: 0.22 }}
    className={`bg-white rounded-3xl shadow-md ${className}`}
  >
    {children}
  </motion.div>
);

export default Card;
