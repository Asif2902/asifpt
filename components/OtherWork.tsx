import { ProjectLinks } from "@/components/ProjectLinks";
import { otherWork } from "@/lib/projects";

export function OtherWork() {
  return (
    <section className="band" id="other">
      <div className="wrap">
        <p className="kicker">Other work</p>
        <h2>The rest of what is deployed.</h2>
        <p>
          A GitHub link is shown only when that repository is public. A live link is shown only when the site is up. A project with both gets both.
        </p>
        <div className="other-list">
          {otherWork.map((project) => (
            <article key={project.name}>
              <h3>
                {project.name}
                {project.handmade ? <span className="hand">Handmade</span> : null}
              </h3>
              <p>{project.summary}</p>
              {project.note ? <p>{project.note}</p> : null}
              <p className="tags">{project.languages}</p>
              <ProjectLinks live={project.live} github={project.github} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
