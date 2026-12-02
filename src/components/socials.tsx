import { socials } from "@/assets/data";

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
    <div className={`flex items-center gap-6 px-5 ${className}`.trim()}>
      {socials.map((social, idx) => (
        <a
          key={idx}
          href={social.url}
          rel="noreferrer"
          target="_blank"
          aria-label={SOCIAL_LABELS[social.type] ?? social.type}
          className={`text-[#111111]/68 transition-colors hover:text-black dark:text-white/72 dark:hover:text-white ${linkClassName}`.trim()}
        >
          <i aria-hidden="true" className={`${social.icon} text-xl ${iconClassName}`.trim()}></i>
        </a>
      ))}
    </div>
  );
}
