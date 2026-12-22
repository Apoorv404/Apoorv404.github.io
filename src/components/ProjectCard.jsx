import { Button, Card } from "react-bootstrap";
import { FiExternalLink, FiGithub, FiStar } from "react-icons/fi";

function ProjectButton({ href, label, icon: Icon, featured, children }) {
  return (
    <Button
      variant="link"
      className={href ? "btn-project btn-sm" : "btn-project-disabled btn-sm"}
      href={href}
      disabled={!href}
      aria-label={label}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
    >
      <Icon className={featured ? undefined : "me-1"} aria-hidden="true" /> {children}
    </Button>
  );
}

export default function ProjectCard({ project, featured = false }) {
  const { name, image, alt, description, demo, github } = project;

  return (
    <Card
      as={featured ? "article" : "div"}
      className={featured ? "project-card featured-project" : "project-card"}
    >
      {featured && <Card.Img variant="top" src={image} alt={alt} width={1200} height={630} />}
      <Card.Body>
        {featured ? (
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
            <Card.Title as="h3" className="mb-0">{name}</Card.Title>
            <span className="featured-label">
              <FiStar aria-hidden="true" /> Featured
            </span>
          </div>
        ) : (
          <Card.Title>{name}</Card.Title>
        )}
        <Card.Text>{description}</Card.Text>
        <div className={`d-flex justify-content-between${featured ? " flex-wrap gap-2" : ""}`}>
          <ProjectButton href={demo} label={`${name} live demo`} icon={FiExternalLink} featured={featured}>
            Live Demo
          </ProjectButton>
          <ProjectButton href={github} label={`${name} on GitHub`} icon={FiGithub} featured={featured}>
            GitHub
          </ProjectButton>
        </div>
      </Card.Body>
    </Card>
  );
}
