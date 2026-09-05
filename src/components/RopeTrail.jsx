import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A winding rope that threads the whole page from top to bottom.
 * The path is generated from the live position of every `[data-rope-node]`
 * anchor, so it re-shapes itself around whatever content is on screen.
 * Scrolling "draws" the rope via a mask whose height follows scroll progress.
 */

const FOCUS_RATIO = 0.62; // where on the viewport the rope tip sits

function buildPath(points) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const cur = points[i];
    const mid = (prev.y + cur.y) / 2;
    d += ` C ${prev.x.toFixed(1)} ${mid.toFixed(1)}, ${cur.x.toFixed(1)} ${mid.toFixed(1)}, ${cur.x.toFixed(1)} ${cur.y.toFixed(1)}`;
  }
  return d;
}

/** Find the length along `path` whose point sits at `targetY` (path is monotonic in y). */
function lengthAtY(path, total, targetY) {
  let lo = 0;
  let hi = total;
  for (let i = 0; i < 18; i += 1) {
    const mid = (lo + hi) / 2;
    if (path.getPointAtLength(mid).y < targetY) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export default function RopeTrail({ containerRef }) {
  const pathRef = useRef(null);
  const maskRef = useRef(null);
  const beadRef = useRef(null);
  const nodesRef = useRef([]);
  const [geo, setGeo] = useState({
    width: 0,
    height: 0,
    d: "",
    nodes: [],
    showLabels: false,
  });

  const measure = useCallback(() => {
    const host = containerRef.current;
    if (!host) return;

    const rect = host.getBoundingClientRect();
    const originY = rect.top + window.scrollY;
    const width = host.clientWidth;
    const height = host.offsetHeight;
    if (!width || !height) return;

    // Wide viewports have real margin either side of the content column, so the
    // rope can swing the full width. Below that it lives in a dedicated left
    // lane (see the matching container padding in App.css) and only wiggles.
    const wide = width >= 1240;
    const lane = width < 640 ? [18, 44] : [24, 58];
    const left = wide ? width * 0.075 : lane[0];
    const right = wide ? width * 0.925 : lane[1];

    const anchors = Array.from(host.querySelectorAll("[data-rope-node]")).map((el, i) => {
      const box = el.getBoundingClientRect();
      return {
        y: box.top + window.scrollY - originY + box.height / 2,
        x: i % 2 === 0 ? left : right,
        label: el.dataset.ropeLabel || "",
        tone: el.dataset.ropeTone || "light",
      };
    });

    if (!anchors.length) return;

    const points = [
      { x: anchors[0].x, y: 0 },
      ...anchors,
      { x: anchors[anchors.length - 1].x, y: height },
    ];

    setGeo({ width, height, d: buildPath(points), nodes: anchors, showLabels: wide });
  }, [containerRef]);

  /* ---- measure on mount, resize, font load and content growth ---- */
  useEffect(() => {
    measure();

    const host = containerRef.current;
    const ro = new ResizeObserver(measure);
    if (host) ro.observe(host);

    window.addEventListener("resize", measure);
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => {});
    const settle = setTimeout(measure, 400);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      clearTimeout(settle);
    };
  }, [measure, containerRef]);

  /* ---- draw the rope as the page scrolls ---- */
  useEffect(() => {
    const path = pathRef.current;
    const host = containerRef.current;
    if (!path || !host || !geo.d) return undefined;

    const total = path.getTotalLength();
    let frame = 0;

    const paint = () => {
      frame = 0;
      const box = host.getBoundingClientRect();
      const start = box.top + window.scrollY;
      const span = host.offsetHeight || 1;
      const focus = window.scrollY + window.innerHeight * FOCUS_RATIO;
      const progress = Math.min(1, Math.max(0, (focus - start) / span));

      const tipY = progress * geo.height;
      maskRef.current?.setAttribute("height", String(Math.max(0, tipY)));

      if (beadRef.current) {
        const point = path.getPointAtLength(lengthAtY(path, total, tipY));
        beadRef.current.setAttribute("transform", `translate(${point.x} ${point.y})`);
        beadRef.current.style.opacity = progress > 0.002 && progress < 0.999 ? "1" : "0";
      }

      nodesRef.current.forEach((node) => {
        if (!node) return;
        const reached = tipY >= Number(node.dataset.ropeY) - 4;
        node.classList.toggle("is-lit", reached);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geo, containerRef]);

  if (!geo.d) return <div className="rope" aria-hidden="true" />;

  return (
    <div className="rope" aria-hidden="true">
      <svg
        className="rope__svg"
        width={geo.width}
        height={geo.height}
        viewBox={`0 0 ${geo.width} ${geo.height}`}
        fill="none"
      >
        <defs>
          <linearGradient id="ropeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5d6829" />
            <stop offset="45%" stopColor="#bf8a2e" />
            <stop offset="100%" stopColor="#77853a" />
          </linearGradient>
          <mask id="ropeReveal">
            <rect ref={maskRef} x="0" y="0" width={geo.width} height="0" fill="#fff" />
          </mask>
          <filter id="ropeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* untravelled trail */}
        <path className="rope__track" d={geo.d} />

        {/* travelled rope */}
        <g mask="url(#ropeReveal)">
          <path className="rope__lit" d={geo.d} ref={pathRef} />
          <path className="rope__twist" d={geo.d} />
        </g>

        {/* section knots */}
        {geo.nodes.map((node, i) => (
          <g
            key={`${node.label}-${i}`}
            className={`rope__knot rope__knot--${node.tone}`}
            data-rope-y={node.y}
            ref={(el) => {
              nodesRef.current[i] = el;
            }}
            transform={`translate(${node.x} ${node.y})`}
          >
            <circle className="rope__knot-halo" r="15" />
            <circle className="rope__knot-ring" r="8" />
            <circle className="rope__knot-core" r="3.5" />
            {geo.showLabels && node.label && (
              <text className="rope__knot-label" x="0" y="-22" textAnchor="middle">
                {node.label}
              </text>
            )}
          </g>
        ))}

        {/* travelling bead at the rope tip */}
        <g className="rope__bead" ref={beadRef} filter="url(#ropeGlow)">
          <circle className="rope__bead-glow" r="11" />
          <circle className="rope__bead-core" r="4.5" />
        </g>
      </svg>
    </div>
  );
}
