// Three real screenshots of ADEV Studio, fanned out. Phone-sized, with the status bar cropped off.
export function Phones() {
  return (
    <div className="phones">
      <figure className="phone phone-l">
        <img
          src="/assets/adev-files.jpg"
          alt="The ADEV Studio file explorer for a project called Resend, listing node_modules, public, .env and JavaScript files"
          width={640}
          height={1393}
        />
      </figure>
      <figure className="phone phone-r">
        <img
          src="/assets/adev-terminal.jpg"
          alt="ADEV Studio with three terminal sessions open and a shell prompt in the Resend workspace"
          width={640}
          height={1393}
        />
      </figure>
      <figure className="phone phone-c">
        <img
          src="/assets/adev-editor.jpg"
          alt="The ADEV Studio code editor showing an HTML file with syntax highlighting and open tabs"
          width={640}
          height={1393}
        />
      </figure>
    </div>
  );
}
