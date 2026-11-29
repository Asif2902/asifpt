import type { GithubLink, LiveLink } from "@/lib/projects";

export function ProjectLinks({
  live,
  github,
  light = false,
}: {
  live?: LiveLink[];
  github?: GithubLink;
  light?: boolean;
}) {
  const tone = light ? "btn light" : "btn";
  return (
    <div className="cta">
      {live?.map((item, index) => (
        <a key={item.href} className={index === 0 ? `${tone} primary` : tone} href={item.href}>
          {item.label}
        </a>
      ))}
      {github ? (
        <a className={live?.length ? tone : `${tone} primary`} href={github.href}>
          {github.label}
        </a>
      ) : null}
    </div>
  );
}
