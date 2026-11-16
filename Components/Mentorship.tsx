export default function Mentorship() {
    return (
        <section id="mentorship" className="snap-section mentorship-page">
            <div className="mentorship-topbar">
                <span>Special Report</span>
                <span>Teaching & Mentorship</span>
            </div>

            <header className="mentorship-header">
                <div className="mentorship-heading">
                    <span className="mentorship-kicker">The Classroom</span>
                    <h2 className="mentorship-title">Teaching programming through practice</h2>
                    <p className="mentorship-deck">
                        Coding Mentor · Timedoor Academy · Feb 2024–Present
                    </p>
                </div>

                <div className="mentorship-stats" aria-label="Teaching experience">
                    <div className="mentorship-stat">
                        <strong>70+</strong>
                        <span>students taught directly</span>
                    </div>
                    <div className="mentorship-stat">
                        <strong>200+</strong>
                        <span>learners across the wider program</span>
                    </div>
                </div>
            </header>

            <div className="mentorship-body">
                <div className="mentorship-overview">
                    <span className="mentorship-label">The experience</span>
                    <p>
                        At Timedoor Academy, I teach programming fundamentals with curriculum-aligned
                        lesson plans and hands-on exercises. I track progress through project work and
                        exams, then share regular updates with the teaching team to support consistent
                        learning across the wider program.
                    </p>
                </div>

                <div className="mentorship-method">
                    <span className="mentorship-label">How I support learning</span>
                    <div className="mentorship-steps">
                        <article className="mentorship-step">
                            <span>01 / PLAN</span>
                            <h3>Set a clear path</h3>
                            <p>Prepare lesson plans aligned with curriculum standards.</p>
                        </article>
                        <article className="mentorship-step">
                            <span>02 / PRACTICE</span>
                            <h3>Learn by doing</h3>
                            <p>Use hands-on exercises and project work to practice programming fundamentals.</p>
                        </article>
                        <article className="mentorship-step">
                            <span>03 / TRACK</span>
                            <h3>Follow progress</h3>
                            <p>Review projects and exams, then share progress updates with the teaching team.</p>
                        </article>
                    </div>
                </div>
            </div>

            <aside className="mentorship-perspective">
                <div>
                    <span className="mentorship-label">Learner-side perspective</span>
                    <h3>Apple Developer Academy @ BINUS</h3>
                </div>
                <p>
                    As a current learner, I experience challenge-based app development first-hand,
                    from research and design through prototyping and implementation. It gives me a
                    recent perspective on the journey I would support as a Tech Mentor.
                </p>
            </aside>

            <nav className="work-nav mentorship-nav" aria-label="Mentorship section navigation">
                <a href="#hero" className="work-nav-link work-nav-prev">◀ Back to Front Page</a>
                <a href="#work" className="work-nav-link work-nav-next">Continue to Selected Work ▶</a>
            </nav>
        </section>
    )
}
