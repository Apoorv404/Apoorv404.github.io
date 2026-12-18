import { useEffect, useRef, useState } from "react";
import { FaJava } from "react-icons/fa";
import { FiCheckSquare, FiDatabase, FiFileText, FiGlobe } from "react-icons/fi";
import {
  SiBootstrap, SiCucumber, SiFlask, SiGit, SiJira, SiLinux, SiMongodb,
  SiNumpy, SiPandas, SiPostman, SiPython, SiPytorch, SiReact,
  SiScikitlearn, SiSelenium, SiTensorflow,
} from "react-icons/si";
import "./TechStack.css";

const groups = [
  {
    title: "AI & Data",
    skills: [
      ["TensorFlow", SiTensorflow, "#ff943c"],
      ["PyTorch", SiPytorch, "#ff6249"],
      ["scikit-learn", SiScikitlearn, "#ffb559"],
      ["NumPy", SiNumpy, "#76caff"],
      ["pandas", SiPandas, "#c4a7ff"],
    ],
  },
  {
    title: "Languages & Databases",
    skills: [
      ["Python", SiPython, "#ffda55"],
      ["SQL", FiDatabase, "#70cfff"],
      ["MongoDB", SiMongodb, "#5cdb81"],
      ["Java", FaJava, "#ff8769"],
    ],
  },
  {
    title: "Web & Libraries",
    skills: [
      ["Beautiful Soup", FiGlobe, "#8adecf"],
      ["Flask", SiFlask, "#f5f5f5"],
      ["React", SiReact, "#61dafb"],
      ["Bootstrap", SiBootstrap, "#b18aff"],
      ["Apache POI", FiFileText, "#ffa562"],
    ],
  },
  {
    title: "Testing",
    skills: [
      ["Postman", SiPostman, "#ff8054"],
      ["Selenium", SiSelenium, "#73db74"],
      ["Cucumber", SiCucumber, "#61d58b"],
      ["TestNG", FiCheckSquare, "#ff9d66"],
    ],
  },
  {
    title: "Tools",
    skills: [
      ["Linux", SiLinux, "#f5f5f5"],
      ["Git", SiGit, "#ff745d"],
      ["Jira", SiJira, "#639aff"],
    ],
  },
];

// Each relationship works in both directions.
const links = Object.entries({
  Python: ["TensorFlow", "PyTorch", "scikit-learn", "NumPy", "pandas", "Beautiful Soup", "Flask", "Selenium"],
  NumPy: ["pandas", "scikit-learn", "TensorFlow", "PyTorch"],
  SQL: ["pandas", "Flask"],
  MongoDB: ["Flask"],
  Java: ["Apache POI", "Selenium", "TestNG", "Cucumber"],
  Flask: ["React", "Postman", "Linux"],
  React: ["Bootstrap", "Selenium", "Git"],
  Selenium: ["Cucumber", "TestNG", "Linux", "Jira"],
  TestNG: ["Apache POI", "Cucumber", "Git"],
  Postman: ["Jira", "Git"],
  Cucumber: ["Jira"],
  Linux: ["Git"],
}).flatMap(([from, targets]) => targets.map(to => [from, to]));

const examples = {
  TensorFlow: "A Python script can train a TensorFlow model on images stored in NumPy arrays.",
  PyTorch: "PyTorch can turn NumPy arrays into tensors for training neural networks in Python.",
  "scikit-learn": "A scikit-learn classifier can learn from a NumPy array of features.",
  NumPy: "NumPy arrays hold the numerical data that many Python machine learning libraries use.",
  pandas: "pandas can load SQL query results into a table for analysis in Python.",
  Python: "Python can prepare data with pandas, train a model with TensorFlow and serve predictions through Flask.",
  SQL: "A Flask app can query a database with SQL and use pandas to summarize the results.",
  MongoDB: "A Flask API can store and retrieve documents in MongoDB.",
  Java: "A Java test can read a spreadsheet with Apache POI and use its rows as inputs for Selenium.",
  "Beautiful Soup": "Beautiful Soup helps Python scripts extract text and links from HTML.",
  Flask: "A React app can call a Flask API hosted on Linux. Postman can test the same endpoints.",
  React: "React components can display data from a Flask API and use Bootstrap for layout.",
  Bootstrap: "Bootstrap provides responsive grids and styles for React components.",
  "Apache POI": "Apache POI lets Java read test cases from Excel files for TestNG.",
  Postman: "Postman can test a Flask API and capture a failed request for a Jira issue.",
  Selenium: "Selenium can run Python or Java browser tests on Linux without opening a visible browser window.",
  Cucumber: "Cucumber scenarios can describe the user actions that Selenium performs in a browser.",
  TestNG: "TestNG can run Java browser tests with different inputs and report which cases failed.",
  Linux: "Linux can host Flask apps and run Selenium tests in a headless browser. Git tracks changes to the code.",
  Git: "Git can track changes to a React app, its automated tests and its Postman collections.",
  Jira: "A Jira bug report can include a failing Selenium test or a Postman request that reproduces the issue.",
};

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
