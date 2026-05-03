"use client";
import { motion } from "motion/react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-bold rounded-2xl transition-colors duration-200 cursor-pointer select-none";

  const sizes: Record<string, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variants: Record<string, string> = {
    primary:
      "bg-[#2D7A45] text-white shadow-lg shadow-[#2D7A45]/25 hover:bg-[#235d35] hover:shadow-xl hover:shadow-[#2D7A45]/30",
    secondary:
      "bg-[#C4854A] text-white shadow-lg shadow-[#C4854A]/25 hover:bg-[#a86c38] hover:shadow-xl hover:shadow-[#C4854A]/30",
    ghost:
      "bg-transparent border-2 border-[#C4854A] text-[#C4854A] hover:bg-[#C4854A] hover:text-white",
  };

  const classes = [
    base,
    sizes[size],
    variants[variant],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps = {
    whileHover: { scale: 1.025 },
    whileTap: { scale: 0.97 },
    transition: { duration: 0.15 },
    className: classes,
  } as const;

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps} onClick={onClick} type="button">
      {children}
    </motion.button>
  );
};

export default Button;
