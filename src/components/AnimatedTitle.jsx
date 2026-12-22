import { useEffect, useRef, useState } from "react";
import "./AnimatedTitle.css";

export default function AnimatedTitle({
  as: Tag = "h2",
  className = "",
  children,
}) {
  const title = String(children);
  const titleRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, [Tag]);

  return (
    <Tag
      ref={titleRef}
      className={`animated-title ${isVisible ? "is-visible" : ""} ${className}`.trim()}
      aria-label={title}
    >
      {Array.from(title, (character, index) => (
        <span
          key={`${character}-${index}`}
          className={character === " "
            ? "animated-title-space"
            : "animated-title-letter"}
          aria-hidden="true"
          style={{ animationDelay: `${index * 35}ms` }}
        >
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </Tag>
  );
}
