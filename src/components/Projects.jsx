import { Container, Card, Row, Col, Button } from "react-bootstrap";
import { FiExternalLink, FiGithub, FiStar } from "react-icons/fi";
import AnimatedTitle from "./AnimatedTitle";
import "./Projects.css";

const featuredProjects = [
  {
    name: "InkMyCV",
    image: "/projects/inkmycv.png",
    alt: "Sample résumé with an ATS readiness score and an AI review suggestion",
    description: "A free résumé builder with customizable sections, a live preview, ATS readiness checks, optional AI feedback, and watermark-free PDF export.",
    demo: "https://inkmycv.onrender.com/",
    github: "https://github.com/Apoorv404/InkMyCV",
  },
  {
    name: "TomaTidy",
    image: "/projects/tomatidy.png",
    alt: "Illustrated tomato timer set to 25 minutes beside a task checklist",
    description: "Plan your day on a Kanban board, set reminders, and keep notes alongside your tasks. Start a Pomodoro timer when you’re ready to focus.",
    demo: "https://apoorv404.github.io/TomaTidy/",
    github: "https://github.com/Apoorv404/TomaTidy",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section py-5" data-aos="fade-up">
      <Container>
        <AnimatedTitle className="section-title text-center mb-5">
          Projects
        </AnimatedTitle>
        <Row xs={1} md={2}>
          {featuredProjects.map(({ name, image, alt, description, demo, github }) => (
            <Col key={name} className="mb-4">
              <Card as="article" className="project-card featured-project">
                <Card.Img variant="top" src={image} alt={alt} width={1200} height={630} />
                <Card.Body>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                    <Card.Title as="h3" className="mb-0">{name}</Card.Title>
                    <span className="featured-label">
                      <FiStar aria-hidden="true" /> Featured
                    </span>
                  </div>
                  <Card.Text>{description}</Card.Text>
                  <div className="d-flex justify-content-between flex-wrap gap-2">
                    <Button
                      variant="link"
                      className="btn-project btn-sm"
                      href={demo}
                      aria-label={`${name} live demo`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiExternalLink aria-hidden="true" /> Live Demo
                    </Button>
                    <Button
                      variant="link"
                      className="btn-project btn-sm"
                      href={github}
                      aria-label={`${name} on GitHub`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub aria-hidden="true" /> GitHub
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        <Row xs={1} md={3} className="justify-content-center">
          {/* Quantum Image Classifier */}
          <Col className="mb-4">
            <Card className="project-card">
              <Card.Body>
                <Card.Title>Quantum Image Classifier</Card.Title>
                <Card.Text>
                  Built an image classifier for Indian bay leaf dataset using hybrid
                  CNN + Quantum Neural Network layers.
                </Card.Text>
                <div className="d-flex justify-content-between">
                  <Button
                    variant="link"
                    className="btn-project btn-sm"
                    href="https://apoorv404-hybrid-cnn-qnn-image-classifier.streamlit.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiExternalLink className="me-1" /> Live Demo
                  </Button>
                  <Button
                    variant="link"
                    className="btn-project btn-sm"
                    href="https://github.com/Apoorv404/Hybrid-CNN-QNN-Image-Classifier"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub className="me-1" /> GitHub
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Workout Tracker */}
          <Col className="mb-4">
            <Card className="project-card">
              <Card.Body>
                <Card.Title>Workout Tracker</Card.Title>
                <Card.Text>
                  Developed a workout tracker using natural language processing
                  (via Nutritionix API) to parse user input about exercises.
                </Card.Text>
                <div className="d-flex justify-content-between">
                  <Button variant="link" className="btn-project-disabled btn-sm" disabled>
                    <FiExternalLink className="me-1" /> Live Demo
                  </Button>
                  <Button
                    variant="link"
                    className="btn-project btn-sm"
                    href="https://github.com/Apoorv404/workout-tracker"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub className="me-1" /> GitHub
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Wi-Fi Speed Complaint Bot */}
          <Col className="mb-4">
            <Card className="project-card">
              <Card.Body>
                <Card.Title>Wi-Fi Speed Complaint Bot</Card.Title>
                <Card.Text>
                  Python script which tweets at your internet service provider if
                  your download/upload speeds are below promised range.
                </Card.Text>
                <div className="d-flex justify-content-between">
                  <Button variant="link" className="btn-project-disabled btn-sm" disabled>
                    <FiExternalLink className="me-1" /> Live Demo
                  </Button>
                  <Button
                    variant="link"
                    className="btn-project btn-sm"
                    href="https://github.com/Apoorv404/Wi-Fi-Speed-Complaint-Bot"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub className="me-1" /> GitHub
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
