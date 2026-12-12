'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
    const breakingRef = useRef<HTMLDivElement>(null)
    const headlineRef = useRef<HTMLDivElement>(null)
    const bodyRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const tl = gsap.timeline({ delay: 0.1 })

        tl.fromTo(
            breakingRef.current,
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
        )
            .fromTo(
                headlineRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
                '-=0.2'
            )
            .fromTo(
                bodyRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
                '-=0.3'
            )
    }, [])

    return (
        <section
            id="hero"
            className="snap-section"
            style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
        >

            {/* Top meta bar — nameplate */}
            <div style={{
                padding: '12px 32px',
                borderBottom: '1px solid rgba(0,0,0,0.15)',
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-typewriter)',
                fontSize: 10,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#888',
            }}>
                <span>Vol. 1 No. 1</span>
                <span>feivelqutby.dev</span>
                <span>Est. 2022</span>
            </div>

            {/* Breaking news bar — now doubles as the "Inside This Issue" index / nav */}
            <div
                ref={breakingRef}
                style={{
                    background: '#0a0a0a',
                    padding: '10px 32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    flexWrap: 'wrap',
                }}
            >
                <span className="issue-label">Inside This Issue</span>

                <nav style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <a href="#mentorship" className="issue-link">Mentorship →</a>
                    <a href="#work" className="issue-link">Selected Work →</a>
                    <a href="#contact" className="issue-link">Get In Touch →</a>
                </nav>
            </div>

            {/* Masthead — byline, headline, deck */}
            <div
                ref={headlineRef}
                style={{
                    padding: '24px 32px 20px',
                    borderBottom: '3px solid #0a0a0a',
                }}
            >
                <hr style={{ border: 'none', borderTop: '1px solid #0a0a0a', marginBottom: 12 }} />

                <h1 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(28px, 7.8vw, 64px)',
                    fontWeight: 900,
                    lineHeight: 0.95,
                    letterSpacing: '0px',
                    color: '#0a0a0a',
                    marginBottom: 16,
                }}>
                    iOS DEVELOPER.<br />
                    TECH MENTOR.<br />
                    PRODUCT BUILDER.
                </h1>

                <hr style={{ border: 'none', borderTop: '1px solid #0a0a0a', marginBottom: 0 }} />

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: 6,
                    fontFamily: 'var(--font-typewriter)',
                    fontSize: 10,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#888',
                }}>
                </div>
            </div>

            {/* Hero body */}
            <div ref={bodyRef} className="hero-body">

                {/* Foto — laid out like a profile spread: column, portrait, column */}
                <div className="photo-frame hero-photo">
                    <div className="hero-spread">
                        <div className="hero-column">
                            <span className="hero-column-kicker">In-Depth Profile</span>
                            <h3 className="hero-column-title">Research First, Then Code</h3>
                            <p>
                                At the Apple Developer Academy, each project started with
                                user research, a PRD, and hi-fi prototypes before any
                                development.
                            </p>
                            <div className="hero-column-stat">
                                <strong>30+</strong>
                                <span>playtests for JASTIP, a board game with a companion app</span>
                            </div>
                            <span className="hero-column-caption">Fig. 01 — Profile</span>
                        </div>

                        <div className="hero-portrait">
                            <img src="/profile.jpg" alt="Feivel Qutby at the Apple Developer Academy @ BINUS" />
                        </div>

                        <div className="hero-column">
                            <span className="hero-column-kicker">Selected Work</span>
                            <h3 className="hero-column-title">Three Builds Worth Reading</h3>
                            <a href="#work" className="hero-column-story">
                                <strong>BuddyGuard</strong>
                                <span>Finding a safe place when walking alone at night.</span>
                            </a>
                            <a href="#project-02" className="hero-column-story">
                                <strong>MangGO</strong>
                                <span>IoT and computer vision that grade mangoes.</span>
                            </a>
                            <a href="#project-03" className="hero-column-story">
                                <strong>Tumpuak</strong>
                                <span>A tilt-to-balance Nasi Padang lunch rush.</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="hero-divider" />

                {/* Bio */}
                <div className="hero-bio">
                    <span style={{
                        fontFamily: 'var(--font-typewriter)',
                        fontSize: 10,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: '#888',
                        borderTop: '2px solid #888',
                        paddingTop: 4,
                        display: 'inline-block',
                    }}>
                        About
                    </span>

                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(22px, 2.5vw, 32px)',
                        fontWeight: 700,
                        lineHeight: 1.2,
                        color: '#0a0a0a',
                    }}>
                        Feivel Qutby
                    </h2>

                    <p style={{
                        borderLeft: '3px solid #0a0a0a',
                        paddingLeft: 16,
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: '#444',
                        lineHeight: 1.7,
                        margin: 0,
                    }}>
                        iOS developer and coding mentor with SwiftUI experience. I taught programming fundamentals to 70+ students, tracking progress through projects and exams. As an Apple Developer Academy @ BINUS learner, I bring a first-hand perspective on challenge-based learning.
                    </p>

                    <a href="/resume.pdf" download="Feivel-Qutby-iOS-Resume.pdf" className="gazette-btn">
                        Download the Gazette (Résumé) ↓
                    </a>

                    <div style={{
                        display: 'flex',
                        gap: 20,
                        fontFamily: 'var(--font-typewriter)',
                        fontSize: 10,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        paddingTop: 16,
                        borderTop: '0.5px solid rgba(0,0,0,0.15)',
                    }}>
                        <a href="https://github.com/FeivelQutby" target="_blank" rel="noreferrer" style={{ color: '#555', textDecoration: 'none', borderBottom: '0.5px solid #aaa', paddingBottom: 1 }}>Github</a>
                        <a href="https://www.linkedin.com/in/feivel-qutby/" target="_blank" rel="noreferrer" style={{ color: '#555', textDecoration: 'none', borderBottom: '0.5px solid #aaa', paddingBottom: 1 }}>LinkedIn</a>
                        <a href="mailto:feivelint@gmail.com" style={{ color: '#555', textDecoration: 'none', borderBottom: '0.5px solid #aaa', paddingBottom: 1 }}>Email</a>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div style={{
                borderTop: '1px solid rgba(0,0,0,0.15)',
                padding: '8px 32px',
                display: 'flex',
                justifyContent: 'space-between',
            }}>
                <span></span>
                <span style={{
                    fontFamily: 'var(--font-typewriter)',
                    fontSize: 10,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#aaa',
                }}>
                    ↓ scroll for mentorship & work
                </span>
            </div>
        </section>
    )
}