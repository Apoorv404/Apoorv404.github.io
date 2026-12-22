import { FaJava } from "react-icons/fa";
import { FiCheckSquare, FiDatabase, FiFileText, FiGlobe } from "react-icons/fi";
import {
  SiBootstrap, SiCucumber, SiFlask, SiGit, SiJira, SiLinux, SiMongodb,
  SiNumpy, SiPandas, SiPostman, SiPython, SiPytorch, SiReact,
  SiScikitlearn, SiSelenium, SiTensorflow,
} from "react-icons/si";

export const groups = [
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
export const links = Object.entries({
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

export const examples = {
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
