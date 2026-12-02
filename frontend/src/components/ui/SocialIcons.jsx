/**
 * Brand glyphs as inline SVG. lucide-react 1.x no longer ships brand icons,
 * so these are hand-kept here. All use currentColor so the parent sets colour.
 */

const paths = {
  facebook:
    "M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63a20.9 20.9 0 0 0-2.27-.12c-2.25 0-3.79 1.37-3.79 3.9v2.15H7.92v2.94h2.54V21h3.04Z",
  instagram:
    "M12 7.38A4.62 4.62 0 1 0 12 16.62 4.62 4.62 0 0 0 12 7.38Zm0 7.62a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.88-7.81a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0ZM21 8.29c-.06-1.43-.38-2.7-1.43-3.74-1.04-1.04-2.31-1.37-3.74-1.44C14.36 3.03 9.64 3.03 8.17 3.11c-1.43.07-2.69.39-3.74 1.43S3.07 6.86 3 8.29c-.08 1.47-.08 6.2 0 7.67.07 1.43.39 2.7 1.43 3.74 1.05 1.04 2.31 1.37 3.74 1.44 1.47.08 6.2.08 7.67 0 1.43-.07 2.7-.39 3.74-1.44 1.04-1.04 1.37-2.31 1.43-3.74.09-1.47.09-6.19 0-7.67Zm-1.9 9.25a3 3 0 0 1-1.7 1.7c-1.17.47-3.96.36-5.26.36s-4.09.1-5.26-.36a3 3 0 0 1-1.7-1.7c-.46-1.18-.36-3.96-.36-5.26s-.1-4.09.36-5.26a3 3 0 0 1 1.7-1.7c1.18-.47 3.96-.36 5.26-.36s4.09-.1 5.26.36a3 3 0 0 1 1.7 1.7c.47 1.17.36 3.96.36 5.26s.11 4.09-.36 5.26Z",
  linkedin:
    "M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.4c0-3.1-.67-5.16-4.28-5.16-1.73 0-2.9.95-3.37 1.85h-.05V8.5H9.5V20h3.37v-5.69c0-1.5.28-2.95 2.14-2.95 1.83 0 1.86 1.71 1.86 3.05V20h3.37l.2-6.6Z",
  twitter:
    "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z",
  youtube:
    "M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.51 2.51 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3L10 15Z",
  whatsapp:
    "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.93.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46Zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2 .52 3.96 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.38h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05Z",
};

export function SocialIcon({ name, size = 16, className = "" }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

const labels = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  twitter: "X (Twitter)",
  youtube: "YouTube",
};

/** Row of round social links. `variant` = "dark" (on navy) | "light" (on white). */
export function SocialLinks({ links, variant = "dark", size = 34 }) {
  const base =
    variant === "dark"
      ? "bg-white/10 text-white hover:bg-accent-600 hover:text-white"
      : "bg-primary-50 text-primary-700 hover:bg-accent-600 hover:text-white";
  return (
    <div className="flex items-center gap-2">
      {Object.entries(links).map(([name, href]) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels[name] || name}
          className={`rounded-full flex items-center justify-center transition-colors duration-200 ${base}`}
          style={{ width: size, height: size }}
        >
          <SocialIcon name={name} size={Math.round(size * 0.45)} />
        </a>
      ))}
    </div>
  );
}
