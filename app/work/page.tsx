import type { Metadata } from "next";
import { ProjectLinks } from "@/components/ProjectLinks";
import { otherWork, products } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A Dev Studio and Ach Agent, plus the other public work by Asif Iqbal. Live links only where the site is up. GitHub links only for public repositories.",
};

export default function WorkPage() {
  return (
    <article>
      <header className="study-hero">
        <div className="page">
          <a className="back" href="/#work">
            Back home
          </a>
          <p className="eyebrow">Work</p>
          <h1>A Dev Studio and Ach Agent, then the other public work.</h1>
          <p className="lede">
            A GitHub link appears only when that repository is public. A live link appears only when the site is up. A project with both gets both.
          </p>
        </div>
      </header>
      <div className="on-paper">
        <div className="page essay">
          <h2 className="work-kicker">Products</h2>
          <div className="work-list lead">
            {products.map((project) => (
              <article key={project.id} id={project.id}>
                <h2>{project.name}</h2>
                <div>
                  <p>{project.summary}</p>
                  {project.note ? <p>{project.note}</p> : null}
                  <p className="tags">{project.languages}</p>
                  <ProjectLinks live={project.live} github={project.github} />
                </div>
              </article>
            ))}
          </div>
          <h2 className="work-kicker">Other public work</h2>
          <div className="work-list">
            {otherWork.map((project) => (
              <article key={project.id} id={project.id}>
                <h2>
                  {project.name}
                  {project.handmade ? <span className="hand">Handmade</span> : null}
                </h2>
                <div>
                  <p>{project.summary}</p>
                  {project.note ? <p>{project.note}</p> : null}
                  <p className="tags">{project.languages}</p>
                  <ProjectLinks live={project.live} github={project.github} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
