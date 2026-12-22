import { Container, Dropdown } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaHackerrank, FaMugHot } from "react-icons/fa";
import { SiBuymeacoffee, SiLeetcode } from "react-icons/si";
import { FiArrowUpRight, FiEye } from "react-icons/fi";
import "./Footer.css";

function SupportMenu() {
  return (
    <Dropdown drop="up" align="end" focusFirstItemOnShow="keyboard">
      <Dropdown.Toggle
        as="button"
        type="button"
        id="support-toggle"
        bsPrefix="support-toggle"
        aria-label="Support me with chai or coffee"
        title="Support me"
      >
        <FaMugHot aria-hidden="true" />
      </Dropdown.Toggle>
      <Dropdown.Menu className="support-menu">
        <Dropdown.Header>Choose a platform</Dropdown.Header>
        <Dropdown.Item href="https://buymeachai.in/apoorv" target="_blank" rel="noreferrer">
          <FaMugHot aria-hidden="true" color="#ffad66" />
          Buy Me a Chai
          <FiArrowUpRight aria-hidden="true" />
        </Dropdown.Item>
        <Dropdown.Item href="https://buymeacoffee.com/apoorvjadhav" target="_blank" rel="noreferrer">
          <SiBuymeacoffee aria-hidden="true" color="#ffdd00" />
          Buy Me a Coffee
          <FiArrowUpRight aria-hidden="true" />
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default function Footer({ totalVisits }) {
  return (
    <footer className="footer py-4">
      <Container className="text-center">
        <div className="social-links mb-3">
          <a href="https://github.com/apoorv404" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://linkedin.com/in/apoorv-jadhav404" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://www.hackerrank.com/profile/Apoorv404" target="_blank" rel="noreferrer"><FaHackerrank /></a>
          <a href="https://leetcode.com/u/Apoorv404" target="_blank" rel="noreferrer"><SiLeetcode /></a>
          <SupportMenu />
        </div>
        <p className="footer-meta">
          <span>© {new Date().getFullYear()} Apoorv Jadhav</span>
          {totalVisits != null && (
            <span className="visit-count">
              <FiEye aria-hidden="true" />
              Total visits <strong>{totalVisits.toLocaleString()}</strong>
            </span>
          )}
        </p>
      </Container>
    </footer>
  );
}
