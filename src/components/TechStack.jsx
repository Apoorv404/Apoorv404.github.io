import { useEffect, useRef, useState } from "react";
import { examples, groups, links } from "../data/techStack";
import { connectionPaths } from "../utils/connectionPaths";
import "./TechStack.css";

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
      setPaths(connectionPaths(links, nodes, compact, root.clientWidth));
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
