import { FiExternalLink, FiTrello } from "react-icons/fi";
import { SiDocker, SiPython, SiSelenium, SiUbuntu } from "react-icons/si";
import ProfilePage from "./ProfilePage";
import "./Certifications.css";

const certifications = [
  {
    title: "Docker Foundations Professional Certificate",
    issuer: "Docker, Inc.",
    date: "2026-10-11",
    url: "https://www.linkedin.com/learning/certificates/48f2748b6cbc63511d187a06e471ee592a7af7ce4bcf9a7a762d4d2ce37b6a6a",
    icon: SiDocker,
    color: "#41b3ff",
  },
  {
    title: "Ubuntu Linux Professional Certificate",
    issuer: "Canonical",
    date: "2026-09-27",
    url: "https://www.linkedin.com/learning/certificates/5f3154d3c0252d61bffca89d32e8d4c4e9f7d7421ff7f4c221f32d78685c6069?trk=share_certificate",
    icon: SiUbuntu,
    color: "#ff784d",
  },
  {
    title: "Learn Selenium with Java, Cucumber & Frameworks",
    issuer: "Udemy",
    date: "2026-06-11",
    url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-67b4412b-d8a8-4a34-8a12-39c46b33a298.pdf",
    icon: SiSelenium,
    color: "#73db74",
  },
  {
    title: "Agile Fundamentals: Including Scrum & Kanban",
    issuer: "Udemy",
    date: "2026-03-08",
    url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-c05e9b18-5a2f-445f-80c6-bc2e394049f0.pdf",
    icon: FiTrello,
    color: "#c4a7ff",
  },
  {
    title: "100 Days of Code: The Complete Python Pro Bootcamp",
    issuer: "Udemy",
    date: "2026-02-02",
    url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-dd7ef41f-3887-4163-bda8-7d0100119f2a.pdf",
    icon: SiPython,
    color: "#ffda55",
  },
];

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function Certifications() {
  return (
    <ProfilePage id="certifications" title="Certifications">
      <div className="profile-card">
        <ul className="certifications">
          {certifications.map(({ title, issuer, date, url, icon: Icon, color }) => (
            <li key={title}>
              <Icon size={32} color={color} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                {issuer} · <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
              </div>
              <a href={url} target="_blank" rel="noopener noreferrer">
                View certificate
                <span className="visually-hidden"> for {title} (opens in a new tab)</span>
                <FiExternalLink aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="profile-card mt-5">
        <h3>Achievements</h3>
        <ul className="skills">
          <li>5-Star Badge on HackerRank</li>
          <li>Elite Badge in NPTEL Course</li>
        </ul>
      </div>
    </ProfilePage>
  );
}
