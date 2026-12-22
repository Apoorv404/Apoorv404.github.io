import { Container, Row, Col } from "react-bootstrap";
import { featuredProjects, otherProjects } from "../data/projects";
import AnimatedTitle from "../components/AnimatedTitle";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

function ProjectRow({ projects, featured = false }) {
  return (
    <Row xs={1} md={featured ? 2 : 3} className={featured ? undefined : "justify-content-center"}>
      {projects.map((project) => (
        <Col key={project.name} className="mb-4">
          <ProjectCard project={project} featured={featured} />
        </Col>
      ))}
    </Row>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects-section py-5" data-aos="fade-up">
      <Container>
        <AnimatedTitle className="section-title text-center mb-5">
          Projects
        </AnimatedTitle>
        <ProjectRow projects={featuredProjects} featured />
        <ProjectRow projects={otherProjects} />
      </Container>
    </section>
  );
}
