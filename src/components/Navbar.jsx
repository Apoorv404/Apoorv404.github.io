import { Navbar, Nav, Container } from "react-bootstrap";
import "./Navbar.css";

export default function AppNavbar({ sections, activeSection }) {
  return (
    <Navbar expand="lg" variant="dark" className="navbar-custom" sticky="top" collapseOnSelect>
      <Container>
        <Navbar.Brand href="/" className="navbar-brand-custom">
          Apoorv
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto" activeKey={activeSection}>
            {sections.map((section) => (
              <Nav.Link
                key={section}
                eventKey={section}
                href={section === "home" ? "#/" : `#/${section}`}
                className="nav-link-custom"
                aria-current={activeSection === section ? "page" : undefined}
              >
                {section[0].toUpperCase() + section.slice(1)}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
