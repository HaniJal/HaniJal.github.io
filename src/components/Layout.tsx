import type { ReactNode } from 'react'
import { CodeRain } from './CodeRain'
import { profile } from '../content'

export function Layout({ page, children }: { page: 'home' | 'resume'; children: ReactNode }) {
  return (
    <>
      <CodeRain />
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap">
          <a className="home-link" href="/">{profile.name}</a>
          <nav aria-label="Main">
            <a href="/#about">About</a>
            <a href="/#projects">Projects</a>
            <a href="/#experience">Experience</a>
            <a href="/resume/" aria-current={page === 'resume' ? 'page' : undefined}>Resume</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <span>© 2026 {profile.name}, {profile.location}</span>
          <a href="https://github.com/HaniJal/HaniJal.github.io">Source code for this site</a>
        </div>
      </footer>
    </>
  )
}
