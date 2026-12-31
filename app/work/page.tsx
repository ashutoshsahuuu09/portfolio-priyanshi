import type { Metadata } from "next";
import Image from "next/image";
import { HexDump, NetworkArt, PhonesArt, RiskArt, ShopArt, Skyline } from "@/components/art";
import { Brand, Line } from "@/components/icons";
import { Investigation } from "@/components/investigation";
import { Nav } from "@/components/nav";
import { email, github, linkedin, mailto, name } from "@/lib/site";
import sky from "../sky.jpg";

export const metadata: Metadata = { title: "Work" };

const jobs = [
  {
    role: "Cybersecurity Ethical Hacking Intern",
    at: "Jazzee Technologies",
    when: "May 2026 – Jul 2026",
    did: "Ran vulnerability assessments and penetration tests on network systems, and documented the weaknesses found.",
  },
  {
    role: "Mobile App Development Intern",
    at: "Syllogistek Systems",
    when: "Jun 2025",
    did: "Built, tested and debugged iOS and Android apps in React Native.",
  },
  {
    role: "MERN Stack Intern",
    at: "CodeBeat",
    when: "Jun 2024 – Jul 2024",
    did: "Built and deployed web apps with MongoDB, React and Node.js, working with a team on GitHub.",
  },
];

const skills = {
  Security: "Vulnerability assessment, penetration testing, network fundamentals, Kali Linux, Nmap, Wireshark, Burp Suite, Volatility",
  Languages: "C, Python, SQL, JavaScript, HTML, CSS",
  "Web, mobile and cloud": "React, React Native, Node.js, MongoDB, Firebase, AWS, Docker, GitHub Actions",
  "Everyday tools": "Git, GitHub, VS Code, Android Studio, Power BI, Word, Excel",
};

function Tile({ art, title, text, children }: { art: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <article className="tile">
      <div className={`tile-art ${art}`} aria-hidden="true">{children}</div>
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  );
}

export default function Work() {
  return (
    <>
      <Nav />
      <main className="wrap">
        <section className="hero">
          <p className="pill enter"><i className="dot" />Graduating June 2027</p>
          <h1 className="enter">
            <span className="mono" aria-hidden="true">PM</span>
            Security tester who knows how apps are <em>built.</em>
          </h1>
          <p className="lede enter">
            I test networks with Kali Linux, Nmap and Burp Suite. Before that, I built web and mobile apps with React.
          </p>
          <div className="actions enter">
            <a className="btn btn-dark" href="#work">See my work</a>
            <a className="btn btn-line" href={mailto}>Email me</a>
          </div>
        </section>

        <section id="work" className="tiles" aria-label="Work">
          <div className="tiles-side">
            <Tile art="art-network" title="Network penetration testing" text="Jazzee Technologies internship, 2026">
              <NetworkArt />
            </Tile>
            <Tile art="art-risk" title="Cyber risk job simulation" text="Deloitte on Forage, 2026">
              <RiskArt />
            </Tile>
          </div>
          <a href="#investigation" className="tile-main">
            <Tile
              art="art-memory"
              title="Memory forensics investigation"
              text="Recovered the OS details, users and timeline from a memory image, 2026"
            >
              <HexDump rows={10} />
            </Tile>
          </a>
          <div className="tiles-side" id="apps">
            <Tile art="art-shop" title="CaratLane clone" text="Online shop with sign-in, browsing and a cart, 2024">
              <ShopArt />
            </Tile>
            <Tile art="art-phones" title="iOS and Android apps" text="Syllogistek Systems internship, 2025">
              <PhonesArt />
            </Tile>
          </div>
        </section>

        <section id="investigation">
          <div className="head">
            <p className="pill">Investigation</p>
            <h2>How I read a <em>memory image.</em></h2>
            <p>The steps behind my forensics project, done in Kali Linux with the Volatility Framework.</p>
          </div>
          <Investigation />
        </section>

        <section id="about">
          <div className="head">
            <p className="pill">About</p>
            <h2>About <em>me</em></h2>
            <p>I started out building apps. Now I test how they break.</p>
          </div>

          <div className="bento">
            <div className="card card-jobs">
              <h3 className="chip">My experience</h3>
              <ol>
                {jobs.map((job) => (
                  <li key={job.at}>
                    <span className="badge" aria-hidden="true">{job.at[0]}</span>
                    <div>
                      <h4>{job.role}</h4>
                      <p>{job.at}<br />{job.when}</p>
                      <p>{job.did}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="card">
              <h3 className="chip">Currently</h3>
              <p className="note tilt-l"><i />In my final year, and focused on security.</p>
            </div>

            <div className="card card-edu">
              <h3 className="chip">Education</h3>
              <div className="note-sm tilt-l">
                <p>Silicon University</p>
                <h4>B.Tech, Electronics and Communication</h4>
                <p>Sep 2023 – Jun 2027</p>
              </div>
              <div className="note-sm tilt-r">
                <p>Kendriya Vidyalaya, Angul</p>
                <h4>Secondary and senior secondary</h4>
                <p>Apr 2011 – Apr 2023</p>
              </div>
              <h3 className="sub">Certifications</h3>
              <ul className="chips">
                <li>Deloitte Cyber Job Simulation, Forage</li>
                <li>McKinsey Forward Program</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="chip">Tools</h3>
              <div className="fan" aria-hidden="true">
                <span style={{ background: "#1f2430" }}><Brand icon="python" /></span>
                <span style={{ background: "#1679a7" }}><Brand icon="wireshark" /></span>
                <span style={{ background: "#557c94" }}><Brand icon="kali" /></span>
                <span style={{ background: "#ff6633" }}><Brand icon="burp" /></span>
                <span style={{ background: "#20232a", color: "#61dafb" }}><Brand icon="react" /></span>
              </div>
              <p className="cap">Python, Wireshark, Kali Linux, Burp Suite and React</p>
            </div>

            <div className="card card-place">
              <div className="place">
                <Image src={sky} alt="" fill sizes="(max-width: 900px) 100vw, 770px" />
                <Skyline />
                <h3 className="chip">Based in</h3>
              </div>
              <p>Bhubaneswar</p>
              <p>Odisha, India</p>
            </div>

            <div className="card card-skills">
              <h3 className="chip">Skills</h3>
              <dl>
                {Object.entries(skills).map(([group, list]) => (
                  <div key={group}>
                    <dt>{group}</dt>
                    <dd>{list}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div>
            <p className="pill"><i className="dot" />Graduating June 2027</p>
            <h2>Let’s talk <em>security.</em></h2>
            <p className="lede">Write to me about security roles, internships or projects.</p>
            <div className="actions">
              <a className="btn btn-dark" href={mailto}>Get in touch</a>
              <a className="btn btn-line" href={linkedin}>LinkedIn</a>
            </div>
            <a className="mail" href={mailto}>or email {email}</a>
          </div>
          <div className="compose" aria-hidden="true">
            <Compose />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-top">
            <div>
              <p className="foot-name"><span className="mono" aria-hidden="true">PM</span>{name}</p>
              <p>Security tester who knows how apps are built.</p>
            </div>
            <ul>
              <li><a href={mailto}>Email</a></li>
              <li><a href={linkedin}>LinkedIn</a></li>
              <li><a href={github}>GitHub</a></li>
            </ul>
          </div>
          <p className="credit">
            Design inspired by <a href="https://tarunbaskar.com">Tarun Baskar</a>. Sky photo by{" "}
            <a href="https://unsplash.com/@fanhungry">Dương Trần Quốc</a> on Unsplash.
          </p>
          <svg className="foot-big" viewBox="0 0 1160 150" aria-hidden="true">
            <text x="0" y="168" textLength="1160" lengthAdjust="spacingAndGlyphs">{name}</text>
          </svg>
        </div>
      </footer>
    </>
  );
}

function Compose() {
  return (
    <>
      <div className="window-bar"><i /><i /><i /><span>New message</span></div>
      <p><span>To</span>{email}</p>
      <p><span>Subject</span>Let’s work together</p>
      <div className="compose-body"><b /><b /><b /></div>
      <div className="compose-foot"><span className="send"><Line icon="send" />Send</span></div>
    </>
  );
}
