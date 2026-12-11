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
        <svg className="tomato-santa-svg" viewBox="0 0 560 245" role="presentation">
          <path className="tomato-santa-rein" d="M30 164 C158 65 248 89 350 132" />
          <g transform="translate(260 112)" className="tomato-santa-sleigh">
            <path d="M16 76 C76 64 143 68 217 83 L202 108 C128 101 63 105 8 94 Z" fill="#911e2e" stroke="#e6bb58" strokeWidth="5" />
            <path d="M12 101 C72 126 156 122 218 101" fill="none" stroke="#e6bb58" strokeWidth="8" strokeLinecap="round" />
            <path d="M43 70 L70 27 L139 27 L173 76" fill="#b52a3b" stroke="#e6bb58" strokeWidth="4" />
            <rect x="73" y="50" width="35" height="29" rx="4" fill="#3c8a6b" stroke="#e6bb58" strokeWidth="3" />
            <rect x="116" y="47" width="35" height="33" rx="4" fill="#d19d32" stroke="#e6bb58" strokeWidth="3" />
            <path d="M91 48 V80 M133 46 V82" stroke="#f8e2a5" strokeWidth="3" opacity=".9" />
            <circle cx="51" cy="13" r="25" fill="#f3c5aa" />
            <path d="M27 6 C30 -32 82 -31 92 10 C70 0 49 -7 27 6 Z" fill="#f6f3ed" />
            <path d="M28 7 C29 -18 67 -30 87 -8 L73 7 Z" fill="#b51f32" />
            <circle cx="89" cy="-9" r="7" fill="#e6bb58" />
            <path d="M32 31 C12 28 6 48 30 53 M69 32 C98 26 106 47 86 57" fill="none" stroke="#f6f3ed" strokeWidth="12" strokeLinecap="round" />
            <path d="M31 22 C34 43 70 44 83 20" fill="none" stroke="#f6f3ed" strokeWidth="13" strokeLinecap="round" />
            <circle cx="43" cy="14" r="3.2" fill="#21272b" /><circle cx="63" cy="14" r="3.2" fill="#21272b" />
            <path d="M43 26 Q54 33 65 25" fill="none" stroke="#a84a42" strokeWidth="3" strokeLinecap="round" />
            <path d="M129 31 C193 9 221 42 238 89" fill="none" stroke="#f6f3ed" strokeWidth="12" strokeLinecap="round" />
            <circle cx="239" cy="89" r="6" fill="#e6bb58" />
          </g>
        </svg>
        <div className="tomato-santa-caption">Tomato · festive nights</div>
      </div>

      <div className="tomato-christmas-wash" />
    </div>
  );
}
