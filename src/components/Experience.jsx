import ProfilePage from "./ProfilePage";
import "./Experience.css";

// Keep roles in reverse chronological order.
const roles = [
  {
    title: "Intern",
    employer: "Cognizant",
    location: "Coimbatore, India",
    dates: "Feb 2026 – Jun 2026",
    contributions: [
      "Automated tests with Selenium, Java, TestNG, and Cucumber.",
      "Built reusable frameworks for parallel, data-driven testing with TestNG.",
      "Exported test results to Excel with Apache POI.",
    ],
  },
];

export default function Experience() {
  return (
    <ProfilePage id="experience" title="Work Experience">
      <div className="profile-card">
        <ol className="experience-timeline">
          {roles.map(({ title, employer, location, dates, contributions }) => (
            <li key={`${employer}-${title}-${dates}`}>
              <header>
                <h3>
                  <span className="role">{title}</span>{" "}
                  <span className="at-symbol">@</span>{employer}
                </h3>
                <span className="timeline-date">{dates}</span>
              </header>
              <p>{location}</p>
              <ul>
                {contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </ProfilePage>
  );
}
