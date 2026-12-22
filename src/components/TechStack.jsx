import { useEffect, useRef, useState } from "react";
import { examples, groups, links } from "../data/techStack";
import "./TechStack.css";

// Narrow layouts share a vertical track between the two columns of buttons.
function compactPath(a, b, center) {
  const edge = node => node.offsetLeft < center ? node.offsetLeft + node.offsetWidth : node.offsetLeft;
  const x = edge(a);
  const endX = edge(b);
  const y = a.offsetTop + a.offsetHeight / 2;
  const endY = b.offsetTop + b.offsetHeight / 2;
  const bend = Math.sign(endY - y) * 10;
  return `M${x},${y} Q${center},${y} ${center},${y + bend}
    V${endY - bend} Q${center},${endY} ${endX},${endY}`;
}

function connectionPath(a, b) {
  if (a.offsetLeft > b.offsetLeft) return connectionPath(b, a);
  const x = a.offsetLeft + a.offsetWidth;
  const y = a.offsetTop + a.offsetHeight / 2;
  const end = b.offsetTop + b.offsetHeight / 2;
  const gap = b.offsetLeft - x;
  if (gap < 0) {
    return `M${x},${y} C${x + 30},${y} ${x + 30},${end} ${x},${end}`;
  }
  if (gap < a.offsetWidth) {
    const mid = x + gap / 2;
    return `M${x},${y} C${mid},${y} ${mid},${end} ${b.offsetLeft},${end}`;
  }
  // Route longer links through the space between the headings and nodes.
  return `M${x},${y} C${x + 36},${y} ${x + 12},42 ${x + 48},42
    H${b.offsetLeft - 48} C${b.offsetLeft - 12},42 ${b.offsetLeft - 36},${end} ${b.offsetLeft},${end}`;
}

export default function TechStack() {
  const network = useRef(null);
  const [paths, setPaths] = useState([]);
  const [selected, setSelected] = useState("Python");
  const [preview, setPreview] = useState(null);
  const active = preview ?? selected;
  const related = links.filter(pair => pair.includes(active)).flat().filter(name => name !== active);

  useEffect(() => {
    const root = network.current;
    const nodes = new Map(Array.from(root.querySelectorAll("button"), node => [node.value, node]));
    const observer = new ResizeObserver(() => {
      const compact = getComputedStyle(root).display === "flex";
      setPaths(links.map(([from, to]) => {
        const a = nodes.get(from);
        const b = nodes.get(to);
        const gap = Math.abs(a.offsetLeft - b.offsetLeft);
        const d = compact ? compactPath(a, b, root.clientWidth / 2) : connectionPath(a, b);
        return { from, to, d, adjacent: !compact && gap > 0 && gap < a.offsetWidth * 2 };
      }));
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="tech-stack" aria-labelledby="stack-title">
      <h2 id="stack-title" className="section-title">Tech Stack</h2>
      <p className="stack-hint">Select a skill to see how these tools work together.</p>
      <div className="stack-content">
        <div className="stack-network" ref={network}>
          <svg className="stack-links" aria-hidden="true">
            {paths.map(({ from, to, d, adjacent }) => {
              const lit = from === active || to === active;
              if (!lit && !adjacent) return null;
              return (
                <g key={from + to} className={lit ? "is-lit" : undefined}>
                  <path d={d} />
                  {lit && <path className="stack-pulse" d={d} pathLength="100" />}
                </g>
              );
            })}
          </svg>
          {groups.map(({ title, skills }) => (
            <div className="stack-group" key={title} role="group" aria-label={title}>
              <h3><span>{title}</span></h3>
              <div className="stack-nodes">
                {skills.map(([name, Icon, color]) => (
                  <button
                    key={name}
                    type="button"
                    value={name}
                    aria-pressed={selected === name}
                    className={active === name ? "is-active" : related.includes(name) ? "is-related" : ""}
                    onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(name); }}
                    onPointerLeave={() => setPreview(null)}
                    onFocus={() => setPreview(name)}
                    onBlur={() => setPreview(null)}
                    onClick={() => setSelected(name)}
                  >
                    <Icon aria-hidden="true" color={color} />
                    {name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="stack-summary" aria-live="polite" aria-atomic="true">
          <strong>{active}</strong> · {related.join(", ")}
          {examples[active] && <span>{examples[active]}</span>}
        </p>
      </div>
    </section>
  );
}
