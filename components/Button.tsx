"use client";

import Link from "next/link";
import type { ButtonVariant } from "@/types/button";

type BaseProps = {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

type ButtonProps = BaseProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

type LinkProps = BaseProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type Props = ButtonProps | LinkProps;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-white font-body font-medium px-6 py-2.5 rounded transition-all hover:shadow-[0_0_20px_#00eefc66] hover:bg-primary-container/90",
  secondary:
    "border-2 border-secondary-container text-secondary-container bg-transparent font-body font-medium px-6 py-2.5 rounded transition-all hover:bg-secondary-container/10",
  tertiary:
    "text-on-surface/70 font-mono text-sm tracking-[0.05em] underline-offset-4 decoration-on-surface/30 underline hover:text-on-surface hover:decoration-on-surface transition-all",
};

const Button = ({ variant = "primary", children, className = "", disabled, ...rest }: Props) => {
  const styles = `${VARIANT_STYLES[variant]} ${disabled ? "opacity-40 pointer-events-none" : ""} ${className}`;

  if ("href" in rest && rest.href) {
    return (
      <Link href={rest.href} className={styles}>
        {children}
      </Link>
    );
  }

  const { onClick, type = "button" } = rest as ButtonProps;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {children}
    </button>
  );
};

export default Button;
