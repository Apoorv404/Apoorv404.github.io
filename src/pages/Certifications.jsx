import { FiExternalLink } from "react-icons/fi";
import { achievements, certifications } from "../data/certifications";
import ProfileList from "../components/ProfileList";
import ProfilePage from "../components/ProfilePage";
import "./Certifications.css";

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
      <ProfileList title="Achievements" items={achievements} />
    </ProfilePage>
  );
}
