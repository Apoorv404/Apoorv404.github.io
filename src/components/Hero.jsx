import { useEffect, useState } from "react";
import { Container, Button } from "react-bootstrap";
import { heroLogos, profile, roles } from "../data/profile";
import "./Hero.css";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [logoMotion] = useState(() =>
    heroLogos.map(() => {
      const duration = 6 + Math.random() * 5;
      return {
        "--float-duration": `${duration}s`,
        "--float-delay": `${-Math.random() * duration}s`,
      };
    }),
  );

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intervalId;

    const updateRotation = () => {
      window.clearInterval(intervalId);

      if (!motionPreference.matches) {
        intervalId = window.setInterval(() => {
          setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
        }, 3500);
      }
    };

    updateRotation();
    motionPreference.addEventListener("change", updateRotation);

    return () => {
      window.clearInterval(intervalId);
      motionPreference.removeEventListener("change", updateRotation);
    };
  }, []);

  return (
    <section id="hero" className="hero-section" data-aos="fade-up">
      <div className="hero-logos" aria-hidden="true">
        {heroLogos.map(({ name, src }, index) => (
          <img
            key={name}
            src={src}
            alt={`${name} logo`}
            className={`hero-logo logo-${index + 1}`}
            style={logoMotion[index]}
          />
        ))}
      </div>
      <Container className="text-center hero-inner">
        <div className="pfp-container mb-4">
          <img src={profile.avatar} alt={`${profile.firstName} Avatar`} className="pfp-img" />
        </div>

        <h1 className="hero-title">
          Hi, I'm <span className="gradient-name">{profile.firstName}</span>
        </h1>
        <h2 className="hero-subtitle mb-3">
          <span key={roles[roleIndex]} className="role">{roles[roleIndex]}</span> <span className="at-symbol">@</span>
          <a href={profile.employerUrl} target="_blank" rel="noopener noreferrer">{profile.employer}</a>
        </h2>
        <p className="hero-description">{profile.introduction}</p>

        <Button
          className="btn-accent btn-lg mt-3 mb-5"
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
        </Button>
      </Container>
    </section>
  );
}
