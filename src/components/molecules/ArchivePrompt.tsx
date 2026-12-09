import Link from "next/link";
import "./ArchivePrompt.css";

interface ArchivePromptProps {
  /** card = results screen box, pill = footer link. */
  variant: "card" | "pill";
  message?: string;
  ctaLabel: string;
  href: string;
  /** Small label next to the link (pill variant). */
  badge?: string;
}

/** Points players at past puzzles they can still play. */
export function ArchivePrompt({ variant, message, ctaLabel, href, badge }: ArchivePromptProps) {
  return (
    <div className={`archive-prompt archive-prompt--${variant}`}>
      {message && <span className="archive-prompt__message">{message}</span>}
      <Link href={href} className="archive-prompt__cta">
        {/* Visible shape lives on the inner span; the link keeps the global 44px tap target. */}
        <span className="archive-prompt__cta-face">
          {ctaLabel}
          {badge && <span className="archive-prompt__badge">{badge}</span>}
        </span>
      </Link>
    </div>
  );
}
