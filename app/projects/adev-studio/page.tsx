import type { Metadata } from "next";
import { Phones } from "@/components/Phones";
import { ProjectLinks } from "@/components/ProjectLinks";

export const metadata: Metadata = {
  title: "ADEV Studio",
  description:
    "ADEV Studio is an Android app by Asif Iqbal with a code editor, terminals, Git and a bundled Node, npm and Python runtime that runs on the phone.",
};

export default function AdevStudioPage() {
  return (
    <article>
      <header className="study-hero tone-sun has-phones">
        <div className="wide study-grid">
          <div className="study-copy">
            <a className="back" href="/#adev">
              Back home
            </a>
            <p className="eyebrow">Android app, beta</p>
            <img className="app-icon" src="/assets/adev-logo.png" alt="" width={72} height={72} />
            <h1>A developer environment that fits in a phone.</h1>
            <p>
              ADEV Studio is a React Native app for Android. It has a Monaco code editor, real terminals, Git, and a
              bundled runtime with Node, npm and Python. All of it runs on the device. The public repository is called
              MobileIDE.
            </p>
            <ProjectLinks
              live={[{ href: "https://www.getadev.tech", label: "Product site" }]}
              github={{ href: "https://github.com/Asif2902/MobileIDE", label: "GitHub" }}
            />
          </div>
          <Phones />
        </div>
      </header>

      <div className="on-paper">
        <div className="page essay">
          <section className="section">
            <p className="eyebrow">What is on the phone</p>
            <h2>An editor, terminals, a runtime and Git.</h2>
            <ol className="pipe">
              <li>
                <p className="where">Editor</p>
                <strong>Monaco</strong>
                <p>The editor behind VS Code, running in a WebView, with a file explorer beside it.</p>
              </li>
              <li>
                <p className="where">Terminals</p>
                <strong>Several at once</strong>
                <p>PTY sessions drawn with xterm. A native PTY library does the work, with a ProcessBuilder fallback.</p>
              </li>
              <li>
                <p className="where">Runtime</p>
                <strong>ARM64 toolchain</strong>
                <p>Node, npm, Python, Git, Clang and LLD, BusyBox, curl, Nano, ripgrep and OpenCode, unpacked on first launch.</p>
              </li>
              <li>
                <p className="where">Git</p>
                <strong>Panel and CLI</strong>
                <p>A Git panel built on JGit, plus command-line Git on the same runtime. Credentials sit in the Android Keystore.</p>
              </li>
            </ol>
          </section>

          <section className="section">
            <p className="eyebrow">Servers on the phone</p>
            <h2>Run npm run dev where you wrote it.</h2>
            <div className="prose">
              <p>
                A background-task manager runs long commands such as <code>npm run dev</code> and <code>next dev</code>,
                keeps their logs, and finds the ports they listen on. Projects live in private workspaces that can hold
                symlinks, and files can be imported from shared storage with a guided flow.
              </p>
              <p>
                The README lists a device test matrix for Next.js 13, 14 and 15, Vite, a demo API and{" "}
                <code>opencode serve</code>. The 1.3.36 release notes report nine device tests passing on an API 30
                phone, including four terminals running at the same time.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">How it is built</p>
            <h2>One environment, shared by everything.</h2>
            <div className="prose">
              <p>
                The interface is React Native 0.86 with React 19 and TypeScript. Kotlin manages the runtime and the
                terminal sessions. C++ provides the PTY and the layer that lets Android launch the bundled tools. Monaco
                and xterm.js run in WebViews.
              </p>
              <p>
                A single class, <code>AdevEnvironment</code>, defines <code>HOME</code>, <code>PREFIX</code>,{" "}
                <code>PATH</code> and the rest of the environment. Every shell, task, Node, Python and Git process, and
                their children, sees the same values. So a command gets the same environment in a terminal and in a
                background task.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Limits</p>
            <h2>What it does not do yet.</h2>
            <div className="prose">
              <p>
                It needs Android 10 or newer. The APK is built for arm64-v8a and x86_64, but the bundled runtime is ARM64
                only. The phone-test APKs described in the README are debug-test signed, not Play-signed releases.
              </p>
              <p>
                An optional Linux ARM64 compatibility pack installs with <code>adev runtime install linux</code>. The
                release notes call it user-mode syscall translation, not a root container or a full Linux kernel.
                Privileged namespaces, mounts and kernel modules stay unavailable.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Checked</p>
            <h2>Version 1.3.36, GPL-3.0.</h2>
            <div className="prose">
              <p>
                Checked against the repository on 1 December 2026, at commit 71703a0. <code>version.json</code> says app
                1.3.36 and runtime 1.17.9. The README still says 1.3.27, so it is behind the code. The screenshots were
                taken on an Android phone running the app.
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
