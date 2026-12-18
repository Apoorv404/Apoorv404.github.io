import { Navbar, Nav, Container } from "react-bootstrap";

const sections = ["Home", "Projects", "Contact", "About"];

export default function AppNavbar({ activeSection, setActiveSection }) {
  return (
    <Navbar expand="lg" variant="dark" className="navbar-custom" sticky="top" collapseOnSelect>
      <Container>
        <Navbar.Brand href="/" className="navbar-brand-custom">
          Apoorv
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto" activeKey={activeSection} onSelect={setActiveSection}>
            {sections.map((label) => {
              const section = label.toLowerCase();
              return (
                <Nav.Link
                  key={section}
                  eventKey={section}
                  className="nav-link-custom"
                  aria-current={activeSection === section ? "page" : undefined}
                >
                  {label}
                </Nav.Link>
              );
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
