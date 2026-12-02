import Link from "next/link";

/**
 * Rounded pill button-link used across the site.
 * variant: green | navy | outline | white | ghost (ghost = for dark backgrounds)
 */
const styles = {
  green: "bg-accent-600 text-white hover:bg-accent-700",
  navy: "bg-primary-700 text-white hover:bg-primary-800",
  outline: "border-2 border-accent-600 text-accent-700 hover:bg-accent-600 hover:text-white",
  white: "bg-white text-primary-800 hover:bg-accent-50",
  ghost: "border-2 border-white/60 text-white hover:bg-white hover:text-primary-800",
};

export default function PillLink({ href, external, children, variant = "green", className = "" }) {
  const cls = `inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors duration-200 ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Same look for a <button> (forms, submit actions). */
export function pillClasses(variant = "green", className = "") {
  return `inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${styles[variant]} ${className}`;
}
