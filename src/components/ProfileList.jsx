export default function ProfileList({ title, items }) {
  return (
    <div className="profile-card mt-5">
      <h3>{title}</h3>
      <ul className="skills">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
