import { useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "../../store/appStore";
import { isValidGenre, type Genre } from "../../config/seoConfig";
import { trackConversion } from "../../services/analytics/conversions";
import "./GenreSwitch.css";

const GENRE_OPTIONS: { genre: Genre; label: string }[] = [
  { genre: "films", label: "Films" },
  { genre: "books", label: "Lit" },
  { genre: "music", label: "Music" },
];

/** Pages that hold today's three boards: "/" and "/films" etc. */
function isGameHome(pathname: string | null): boolean {
  return pathname === "/" || isValidGenre(pathname?.slice(1));
}

export function GenreSwitch() {
  const pathname = usePathname();
  const router = useRouter();
  const activeGenre = useAppStore((s) => s.activeGenre);
  const setActiveGenre = useAppStore((s) => s.setActiveGenre);

  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const buttonRefs = useRef<Map<Genre, HTMLButtonElement>>(new Map());

  const handleClick = (genre: Genre) => {
    // Elsewhere (archive, how-to-play) the switch takes you to today's game.
    if (!isGameHome(pathname)) {
      trackConversion("genre_selected", { genre });
      setActiveGenre(genre);
      router.push(`/${genre}`);
      return;
    }
    if (genre === activeGenre) return;
    trackConversion("genre_selected", { genre });
    // On the game home all boards are mounted: swap in place, no navigation.
    setActiveGenre(genre);
    window.history.replaceState(null, "", `/${genre}`);
  };

  // Roving tabindex: Arrow keys move focus between tabs and activate them
  // (automatic-activation tablist pattern).
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (index + dir + GENRE_OPTIONS.length) % GENRE_OPTIONS.length;
    const nextGenre = GENRE_OPTIONS[nextIndex].genre;
    buttonRefs.current.get(nextGenre)?.focus();
    handleClick(nextGenre);
  };

  const setButtonRef = useCallback(
    (genre: Genre) => (el: HTMLButtonElement | null) => {
      if (el) buttonRefs.current.set(genre, el);
      else buttonRefs.current.delete(genre);
    },
    []
  );

  const positionPill = useCallback(() => {
    const pill = pillRef.current;
    const container = containerRef.current;
    const activeBtn = buttonRefs.current.get(activeGenre);
    if (!pill || !container || !activeBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    return { left: btnRect.left - containerRect.left, width: btnRect.width };
  }, [activeGenre]);

  useEffect(() => {
    const dims = positionPill();
    if (!dims) return;

    const pill = pillRef.current;
    if (!pill) return;

    const isInitial = !pill.style.width;

    if (
      isInitial ||
      (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
    ) {
      pill.style.left = `${dims.left}px`;
      pill.style.width = `${dims.width}px`;
      return;
    }

    let tween: { kill: () => void } | null = null;
    import("gsap").then(({ default: gsap }) => {
      tween = gsap.to(pill, {
        left: dims.left,
        width: dims.width,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    return () => {
      tween?.kill();
    };
  }, [activeGenre, positionPill]);

  return (
    <div
      className="genre-switch"
      ref={containerRef}
      role="tablist"
      aria-label="Puzzle genre"
    >
      <span className="genre-switch__pill" ref={pillRef} aria-hidden="true" />
      {GENRE_OPTIONS.map(({ genre, label }, index) => (
        <button
          key={genre}
          ref={setButtonRef(genre)}
          className={`genre-switch__button${genre === activeGenre ? " genre-switch__button--active" : ""}`}
          role="tab"
          aria-selected={genre === activeGenre}
          tabIndex={genre === activeGenre ? 0 : -1}
          onClick={() => handleClick(genre)}
          onKeyDown={(e) => handleKeyDown(e, index)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
