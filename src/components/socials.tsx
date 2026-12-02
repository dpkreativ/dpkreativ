import { socials } from "@/assets/data";
import { cn } from "@/lib/utils";

const SOCIAL_LABELS: Record<string, string> = {
  email: "Email Divine Orji",
  linkedin: "Divine Orji on LinkedIn",
  github: "Divine Orji on GitHub",
  blog: "Divine Orji Technical Writing Portfolio",
  youtube: "Divine Orji on YouTube",
};

type SocialsProps = {
  className?: string;
  linkClassName?: string;
  iconClassName?: string;
};

export default function Socials({
  className = "",
  linkClassName = "",
  iconClassName = "",
}: SocialsProps) {
  return (
    <div className={cn("flex items-center gap-6 px-5", className)}>
      {socials.map((social, idx) => (
        <a
          key={idx}
          href={social.url}
          rel="noreferrer"
          target="_blank"
          aria-label={SOCIAL_LABELS[social.type] ?? social.type}
          className={cn(
            "text-[#111111]/68 transition-colors hover:text-black dark:text-white/72 dark:hover:text-white",
            linkClassName,
          )}
        >
          <i aria-hidden="true" className={cn(social.icon, "text-xl", iconClassName)}></i>
        </a>
      ))}
    </div>
  );
}
