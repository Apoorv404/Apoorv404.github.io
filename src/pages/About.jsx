import { education } from "../data/education";
import { profile, hobbies } from "../data/profile";
import ProfileList from "../components/ProfileList";
import ProfilePage from "../components/ProfilePage";
import "./About.css";

export default function About() {
  return (
    <ProfilePage id="about" title="About Me">
      <div className="profile-card">
        <p>
          {profile.about}
          <br /><br />
          {profile.interests}
        </p>
      </div>

      <div className="profile-card mt-5">
        <h3>Education</h3>
        <div className="timeline">
          {education.map(({ title, dates, institution, result }) => (
            <div key={title} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>{title}</h4>
                <span className="timeline-date">{dates}</span>
                <p>{institution}</p>
                <p>{result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProfileList title="Hobbies" items={hobbies} />
    </ProfilePage>
  );
}
