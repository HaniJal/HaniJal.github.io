import { Layout } from '../components/Layout'
import { awards, education, jobs, profile, resume, skills } from '../content'

export function Resume() {
  return (
    <Layout page="resume">
      <div className="wrap panel resume">
        <div className="resume-bar">
          <p>Last updated {resume.updated}</p>
          <div className="actions">
            <a className="button primary" href={profile.pdf} download>Download PDF</a>
            <button className="button" type="button" onClick={() => window.print()}>Print</button>
          </div>
        </div>

        <h1>{profile.name}</h1>
        <p className="role">{profile.title}</p>
        <p className="links">
          <span>{profile.location}</span>
          <a href={profile.linkedin}>linkedin.com/in/haniyeh-jalayeri</a>
          <a href={profile.github}>github.com/HaniJal</a>
        </p>

        <h2>Summary</h2>
        <p>{resume.summary}</p>

        <h2>Technical skills</h2>
        <dl className="skills">
          {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
        </dl>

        <h2>Work experience</h2>
        {jobs.map((job) => (
          <article className="entry" key={job.role}>
            <h3>{job.role}</h3>
            <p className="org">{job.org}, {job.when}</p>
            <ul>{job.full.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}

        <h2>Projects</h2>
        {resume.projects.map((p) => (
          <article className="entry" key={p.title}>
            <h3><a href={p.href}>{p.title}</a></h3>
            <p className="org">{p.tech}</p>
            <ul>{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}

        <h2>Education</h2>
        {education.map((e) => (
          <article className="entry" key={e.title}><h3>{e.title}</h3><p className="org">{e.detail}</p></article>
        ))}

        <h2>Certifications, awards and honours</h2>
        <ul>{awards.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
    </Layout>
  )
}
