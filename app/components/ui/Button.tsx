"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      children,
      href,
      external = false,
      className = "",
      disabled = false,
      onClick,
      type = "button",
    },
    ref,
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

    const variants = {
      primary:
        "bg-accent text-surface hover:bg-accent-hover active:bg-gray-800 border border-accent shadow-subtle hover:shadow-card",
      secondary:
        "bg-accent-soft text-foreground hover:bg-hover-surface active:bg-gray-1000 border border-border-subtle shadow-subtle hover:shadow-card hover:border-gray-700",
      ghost:
        "bg-transparent text-text-muted hover:text-text-secondary hover:bg-hover-surface active:bg-gray-800 border border-transparent",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm h-8 rounded-md gap-1.5",
      md: "px-4 py-2 text-sm h-9 rounded-md gap-2",
      lg: "px-6 py-2.5 text-base h-11 rounded-lg gap-2",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    const content = (
      <motion.button
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled}
        onClick={onClick}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 400,
          duration: 0.15,
        }}
      >
        {children}
      </motion.button>
    );

    if (href) {
      const linkProps = external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {};

      return (
        <a href={href} {...linkProps} className="inline-block">
          {content}
        </a>
      );
    }

    return content;
  },
);

Button.displayName = "Button";

export { Button };
