import { AgentFlow } from '../components/AgentFlow'
import { Layout } from '../components/Layout'
import { TypedName } from '../components/TypedName'
import { about, awards, education, featured, jobs, moreProjects, profile, projects, skills } from '../content'

export function Home() {
  return (
    <Layout page="home">
      <section className="hero wrap">
        <div>
          <p className="role">{profile.title} in Toronto</p>
          <TypedName name={profile.name} />
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <a className="button primary" href="/resume/">View resume</a>
            <a className="button" href={profile.linkedin}>LinkedIn</a>
            <a className="button" href={profile.github}>GitHub</a>
          </div>
        </div>
        <img className="portrait" src="/haniyeh.jpg" alt="Portrait of Haniyeh Jalayeri" width="800" height="800" />
      </section>

      <section className="wrap panel about" id="about">
        <div className="about-text">
          <h2>About me</h2>
          {about.text.map((t) => <p key={t}>{t}</p>)}
        </div>
        <dl className="facts">
          {about.facts.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.value}</dd></div>)}
        </dl>
      </section>

      <section className="wrap panel projects" id="projects">
        <h2>Projects</h2>
        <article className="featured">
          <div className="featured-head">
            <div>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <p className="tech">{featured.tech}</p>
              <a className="button" href={featured.code} aria-label={`GitHub: ${featured.title}`}>GitHub</a>
            </div>
            <img src={featured.image} alt={featured.alt} width="1200" height="675" />
          </div>
          <h4>Follow a question through the system</h4>
          <AgentFlow />
          <h4>Design decisions</h4>
          <dl className="decisions">
            {featured.decisions.map((d) => (
              <div key={d.title}><dt>{d.title}</dt><dd>{d.text}</dd></div>
            ))}
          </dl>
        </article>

        <div className="project-rows">
          {projects.map((p) => (
            <article key={p.title}>
              <img src={p.image} alt={p.alt} width="1200" height="675" loading="lazy" />
              <div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <p className="tech">{p.tech}</p>
              <p className="links">{p.links.map((l) => <a key={l.href} href={l.href} aria-label={`${l.text}: ${p.title}`}>{l.text}</a>)}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="more-title">Smaller projects</h3>
        <ul className="more">
          {moreProjects.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.text} <span className="tech">{p.tech}</span></span>
              <a href={p.link.href} aria-label={`${p.link.text}: ${p.title}`}>{p.link.text}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap panel" id="experience">
        <div>
          <h2>Experience</h2>
          {jobs.map((job) => (
            <article className="job" key={job.role}>
              <p className="when">{job.when}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="org">{job.org}</p>
                <ul>{job.home.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap panel" id="skills">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
        </dl>
      </section>

      <section className="wrap panel" id="education">
        <h2>Education and awards</h2>
        <div className="two">
          <div>
            {education.map((e) => (
              <div className="school" key={e.title}><h3>{e.title}</h3><p>{e.detail}</p></div>
            ))}
          </div>
          <ul className="awards">{awards.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section className="wrap panel contact" id="contact">
        <div>
          <h2>Let’s talk about your team</h2>
          <p>I’m happy to hear about roles and projects. LinkedIn is the best way to reach me.</p>
          <div className="actions">
            <a className="button primary" href={profile.linkedin}>Message me on LinkedIn</a>
              <a className="button" href={profile.github}>GitHub</a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
