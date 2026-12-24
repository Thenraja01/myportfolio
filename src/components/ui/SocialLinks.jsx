import { Github, Linkedin, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const variantStyles = {
  nav: {
    container: "flex items-center gap-1",
    link: "p-2 rounded-md text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors",
    iconClass: "h-[18px] w-[18px]",
  },
  footer: {
    container: "flex items-center gap-4",
    link: "p-3 rounded-full bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/50 shadow-xs transition-all",
    iconClass: "h-[18px] w-[18px]",
  },
};

export function SocialLinks({ socials = {}, variant = "nav", className }) {
  const styles = variantStyles[variant] || variantStyles.nav;

  const items = [
    socials.github && {
      key: "github",
      href: socials.github,
      label: "GitHub",
      external: true,
      Icon: Github,
    },
    socials.linkedin && {
      key: "linkedin",
      href: socials.linkedin,
      label: "LinkedIn",
      external: true,
      Icon: Linkedin,
    },
    socials.email && {
      key: "email",
      href: `mailto:${socials.email}`,
      label: "Email",
      external: false,
      Icon: Mail,
    },
  ].filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className={cn(styles.container, className)}>
      {items.map(({ key, href, label, external, Icon }) => (
        <a
          key={key}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          aria-label={label}
          className={styles.link}
        >
          <Icon className={styles.iconClass} />
        </a>
      ))}
    </div>
  );
}
