import { useEffect, useState, type CSSProperties } from "react";

const bulbs = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${1 + (index * 3.65)}%`,
  dip: `${15 + Math.sin(index / 2.35) * 13 + (index % 4) * 3}px`,
  color: ["#d84343", "#e5bd62", "#5a9b72", "#8cb8c7"][index % 4],
  delay: `${(index % 9) * 0.13}s`,
}));

const snowflakes = Array.from({ length: 46 }, (_, index) => ({
  id: index,
  left: `${(index * 19) % 100}%`,
  size: `${4 + (index % 4) * 2}px`,
  delay: `${(index % 16) * 0.32}s`,
  duration: `${7 + (index % 8) * 0.9}s`,
  drift: `${((index % 7) - 3) * 20}px`,
}));

export function ChristmasEntrance() {
  const [isOpen, setIsOpen] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener?.("change", syncMotion);
    const timer = window.setTimeout(() => setIsOpen(false), 10200);
    return () => {
      window.clearTimeout(timer);
      motionQuery.removeEventListener?.("change", syncMotion);
    };
  }, []);

  return (
    <div className={`tomato-christmas-entrance ${isOpen ? "is-open" : ""}`} aria-hidden="true">
      <div className="tomato-christmas-garland">
        <svg className="tomato-christmas-wire" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <path d="M0 30 C135 79 230 78 370 35 S615 0 770 38 S1045 82 1200 28" />
        </svg>
        {bulbs.map((bulb) => (
          <span
            key={bulb.id}
            className="tomato-christmas-bulb"
            style={{ left: bulb.left, top: bulb.dip, "--bulb-color": bulb.color, "--bulb-delay": bulb.delay } as CSSProperties}
          />
        ))}
        <div className="tomato-christmas-ribbon tomato-christmas-ribbon-left" />
        <div className="tomato-christmas-ribbon tomato-christmas-ribbon-right" />
      </div>

      {!reducedMotion && (
        <div className="tomato-christmas-snow">
          {snowflakes.map((flake) => (
            <span
              key={flake.id}
              className="tomato-christmas-flake"
              style={{ left: flake.left, width: flake.size, height: flake.size, animationDelay: flake.delay, animationDuration: flake.duration, "--snow-drift": flake.drift } as CSSProperties}
            />
          ))}
        </div>
      )}

      <div className="tomato-santa-flight">
        <img className="tomato-santa-realistic" src="/christmas-santa-sleigh-realistic.png" alt="" aria-hidden="true" />
        <div className="tomato-santa-caption">Tomato · festive nights</div>
      </div>

      <div className="tomato-christmas-wash" />
    </div>
  );
}
