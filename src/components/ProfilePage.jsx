import AnimatedTitle from "./AnimatedTitle";
import "./ProfilePage.css";

export default function ProfilePage({ id, title, children }) {
  return (
    <section id={id} className="profile-page" aria-label={title} data-aos="fade-up">
      <AnimatedTitle className="section-title text-center mb-5">
        {title}
      </AnimatedTitle>
      {children}
    </section>
  );
}
