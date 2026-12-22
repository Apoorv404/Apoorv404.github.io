import { Container, Dropdown } from "react-bootstrap";
import { FaMugHot } from "react-icons/fa";
import { FiArrowUpRight, FiEye } from "react-icons/fi";
import { profile } from "../data/profile";
import { socialLinks, supportLinks } from "../data/socialLinks";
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
        {supportLinks.map(({ label, href, icon: Icon, color }) => (
          <Dropdown.Item key={href} href={href} target="_blank" rel="noreferrer">
            <Icon aria-hidden="true" color={color} />
            {label}
            <FiArrowUpRight aria-hidden="true" />
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default function Footer({ totalVisits }) {
  return (
    <footer className="footer py-4">
      <Container className="text-center">
        <div className="social-links mb-3">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <Icon aria-hidden="true" />
            </a>
          ))}
          <SupportMenu />
        </div>
        <p className="footer-meta">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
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
