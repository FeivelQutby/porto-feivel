'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

type ProjectDetail = {
    label: string
    value: string
}

type ProjectImage = {
    id: string
    title: string
    src?: string
    alt?: string
    fit?: 'cover' | 'contain'
}

type Project = {
    id: string
    title: string
    desc: string
    body: string
    tags: string[]
    link: string | null
    linkLabel?: string
    year?: string
    role?: string
    imageSurface?: 'paper'
    image?: {
        src: string
        alt: string
    }
    gallery?: ProjectImage[]
    details?: ProjectDetail[]
}

export const projects: Project[] = [
    {
        id: '01',
        title: 'BuddyGuard',
        desc: 'Safe Place Navigator for Safer Urban Mobility',
        body: 'BuddyGuard is an iOS safety app designed to help women walking alone at night reach support more easily.',
        tags: ['SwiftUI', 'Firebase', 'MapKit', 'CoreLocation', 'WatchKit'],
        link: 'https://github.com/FeivelQutby/BuddyGuard',
        linkLabel: 'View source on GitHub →',
        role: 'Researcher & Tech Lead · Team Project',
        image: {
            src: '/BuddyGuard/ui.png',
            alt: 'BuddyGuard iPhone and Apple Watch interface overview showing safety and location features',
        },
        gallery: [
            {
                id: '02',
                title: 'Police station research visit',
                src: '/BuddyGuard/polres.png',
                alt: 'Project team meeting at a police station, with public safety information displayed behind them',
            },
            {
                id: '03',
                title: 'Team work session',
                src: '/BuddyGuard/Exhib.jpeg',
                alt: 'BuddyGuard team with app displays and project materials during a work session',
                fit: 'cover',
            },
            {
                id: '04',
                title: 'BuddyGuard team',
                src: '/BuddyGuard/afterReview.jpeg',
                alt: 'BuddyGuard project team standing together in front of the project display',
                fit: 'cover',
            },
        ],
        details: [
            {
                label: 'The challenge',
                value: 'Many women feel unsafe walking alone at night and may not know what to do or how to reach help when that feeling starts.',
            },
            {
                label: 'My contribution',
                value: 'Led user research and app architecture for a team building a SwiftUI safety app with Firebase and location services.',
            },
            {
                label: 'Design approach',
                value: 'Keep the first response simple: guide someone to a nearby safe place, share their live location, notify trusted contacts, and connect them with emergency support in one flow.',
            },
            {
                label: 'Technology',
                value: 'SwiftUI, WatchKit, Firebase, Cloudflare Worker, AppIntents, MapKit, CoreLocation, WidgetKit, ActivityKit, WatchConnectivity, UserNotifications, GoogleSignIn, Foundation, UIKit.',
            },
        ],
    },
    {
        id: '02',
        title: 'MangGO',
        desc: 'Companion App for IoT-Powered Mango Grading',
        body: 'MangGO is an IoT mango-grading system with a companion app. It combines computer vision and sensor data to assess mango size, color, weight, and visible skin defects, aiming to make grading faster and more consistent than manual inspection.',
        tags: ['IoT', 'Computer Vision', 'ESP32', 'Core ML', 'BLE'],
        link: null,
        role: 'Team Project · Researcher, Tech Lead & IoT Product Designer/Developer',
        imageSurface: 'paper',
        image: {
            src: '/MangGO/data-network.png',
            alt: 'ESP32 gathers sensor readings, sends them over BLE to an iPhone for Core ML processing, then stores results in a database over Wi-Fi',
        },
        gallery: [
            {
                id: '02',
                title: 'Physical device concept',
                src: '/MangGO/physical-design.png',
                alt: 'Hand-drawn physical concept for a mango grader with a camera, lights, sensors, servo, and capture button',
            },
            {
                id: '03',
                title: 'Prototyping the electronics',
                src: '/MangGO/solder.jpeg',
                alt: 'Team members soldering and testing electronics for the MangGO grading device',
                fit: 'cover',
            },
            {
                id: '04',
                title: 'MangGO at project exhibition',
                src: '/MangGO/ExhibitionMangGo.jpeg',
                alt: 'MangGO team presenting the grading system, prototype, and project boards at an exhibition',
                fit: 'cover',
            },
        ],
        details: [
            {
                label: 'The challenge',
                value: 'Manual visual inspection is subjective and time-consuming, making consistent grading difficult at scale and increasing the chance of missed defects.',
            },
            {
                label: 'My contribution',
                value: 'Directed user research and technical design for the team’s IoT grading system and companion app.',
            },
            {
                label: 'Design approach',
                value: 'Use a guided scan cycle: load the mango, scan one side, flip and measure it, scan the other side, then show the grade.',
            },
            {
                label: 'Technology',
                value: 'ESP32, camera, Time-of-Flight sensor, load cell, servo, LED strip, BLE, Wi-Fi, iPhone, Core ML, and database.',
            },
        ],
    },
    {
        id: '03',
        title: 'Tumpuak',
        desc: 'A Tilt-to-Balance Nasi Padang Game',
        body: 'Tumpuak turns the “Compact” theme into a chaotic Nasi Padang lunch rush. Players tilt their iPhone to move the waiter, catch incoming plates, and stack as many as possible before time runs out.',
        tags: ['Game Jam', 'iOS', 'Gyroscope', 'Haptics', '2D Illustration'],
        link: null,
        role: 'Game Developer · Game Jam Team',
        image: {
            src: '/Tumpuak/Gameplay.png',
            alt: 'Tumpuak gameplay showing a waiter balancing dishes, with a timer and plate count on screen',
        },
        gallery: [
            {
                id: '02',
                title: 'Start screen & art direction',
                src: '/Tumpuak/StartView.png',
                alt: 'Tumpuak title screen with the game logo, a Padang dish, and a start button',
            },
            {
                id: '03',
                title: 'Team & game at the exhibition',
                src: '/Tumpuak/exhibramean.jpeg',
                alt: 'Tumpuak team posing beside the game poster, monitor, and exhibition display',
                fit: 'cover',
            },
            {
                id: '04',
                title: 'Tumpuak at the exhibition',
                src: '/Tumpuak/exhibtumpuak.jpeg',
                alt: 'Tumpuak exhibition display with a game poster, gameplay on a monitor, and a laptop',
                fit: 'cover',
            },
        ],
        details: [
            {
                label: 'My contribution',
                value: 'As the game developer, I shaped the concept and implemented the gameplay mechanics and design decisions developed through team discussions.',
            },
            {
                label: 'Core loop',
                value: 'Tilt the phone to steer the waiter, position their hands to catch plates, and keep the growing stack balanced until the timer runs out.',
            },
            {
                label: 'Worldbuilding',
                value: 'A Rumah Gadang-inspired logo, illustrated Padang warung, orange uniform, Minang-inspired music, crowd sounds, and familiar dishes carry the setting throughout the game.',
            },
            {
                label: 'iPhone interaction',
                value: 'Gyroscope steering makes the phone part of the waiter’s balance, while haptics add tactile feedback as players catch and handle plates.',
            },
        ],
    },
    {
        id: '04',
        title: 'JASTIP',
        desc: 'A Board Game With a Companion App',
        body: 'JASTIP is a competitive board game where players pack souvenirs into limited luggage, paired with a SwiftUI app that syncs every player’s phone in real time.',
        tags: ['SwiftUI', 'Firebase', 'Vision', 'Core Motion', 'Board Game'],
        link: null,
        role: 'Researcher, Designer & Programmer · Team Project',
        details: [
            {
                label: 'Playtesting',
                value: 'Iterated through 30+ playtests with 100+ participants, reworking turn order, trading, the restock rule, and the weight modifier based on player feedback.',
            },
            {
                label: 'Companion app',
                value: 'QR code scanning with Vision reveals item weights, and Core Motion reads the phone’s angle to switch between the front and back cameras.',
            },
            {
                label: 'Technology',
                value: 'SwiftUI, Firebase, Vision, Core Motion.',
            },
        ],
    },
    {
        id: '05',
        title: 'Padu',
        desc: 'Shared Expense Tracking for Couples',
        body: 'Padu is an iOS app that helps couples keep track of the expenses they share.',
        tags: ['SwiftUI', 'Firebase', 'Vision', 'Share Extension'],
        link: 'https://testflight.apple.com/join/FCrqZv2Y',
        linkLabel: 'Try it on TestFlight →',
        role: 'UI & iOS Developer · Team of Three',
        details: [
            {
                label: 'My contribution',
                value: 'Built much of the SwiftUI interface, including onboarding, invite-based partner pairing, transaction views, and the monthly recap.',
            },
            {
                label: 'Receipt capture',
                value: 'A Share Extension reads transfer receipts on device with Vision, so expenses can be recorded without manual typing.',
            },
            {
                label: 'Technology',
                value: 'SwiftUI, Firebase, Vision, Share Extension, Sign in with Apple, Google Sign-In.',
            },
        ],
    }
]

// Kept for reuse elsewhere (e.g. Footer) now that each project gets its own
// full page and there's no room for a persistent sidebar next to the articles.
export const stack = [
    { category: 'Languages', items: ['JavaScript', 'Python', 'C', 'Java', 'Swift'] },
    { category: 'Frameworks', items: ['Next.js', 'React Native', 'Node.js', 'SwiftUI', 'Phaser 3'] },
    { category: 'Tools', items: ['VS Code', 'Git'] },
]



export const ads = [
    {
        label: 'Open to Opportunities',
        headline: 'iOS Developer & Tech Mentor',
        body: 'Interested in a role or collaboration? Let’s talk.',
        cta: 'Email me →',
        href: 'mailto:feivelint@gmail.com',
    },
]

// The first project keeps id="work" so the Hero's "Selected Work →"
// teaser link still resolves — every project after it gets its own
// #project-XX anchor for direct linking and Prev/Next navigation.
export function getSectionId(index: number) {
    return index === 0 ? 'work' : `project-${projects[index].id}`
}

export default function Projects() {
    const pageRefs = useRef<(HTMLElement | null)[]>([])

    useEffect(() => {
        pageRefs.current.forEach((page) => {
            if (!page) return
            const content = page.querySelector('.work-page-content')
            if (!content) return
            gsap.set(content, { opacity: 0, y: 24 })
            ScrollTrigger.create({
                trigger: page,
                start: 'top 70%',
                onEnter: () => gsap.to(content, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }),
                onEnterBack: () => gsap.to(content, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }),
            })
        })
        return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
    }, [])

    return (
        <>
            {projects.map((project, index) => {
                const sectionId = getSectionId(index)
                const isFirst = index === 0
                const isLast = index === projects.length - 1

                const prevHref = isFirst ? '#mentorship' : `#${getSectionId(index - 1)}`
                const prevLabel = isFirst ? 'Back to Mentorship' : `Prev: ${projects[index - 1].title}`

                const nextHref = isLast ? '#contact' : `#${getSectionId(index + 1)}`
                const nextLabel = isLast ? 'Get In Touch' : `Next: ${projects[index + 1].title}`
                // Projects without pictures yet get a text-only page
                const hasVisuals = Boolean(project.image || project.gallery)
                const gallery = project.gallery ?? [
                    { id: '02', title: 'Image placeholder' },
                    { id: '03', title: 'Image placeholder' },
                    { id: '04', title: 'Image placeholder' },
                ]
                const details = project.details ?? [
                    { label: 'My role', value: 'Add your role and contribution here.' },
                    { label: 'Outcome', value: 'Add the result or what you learned.' },
                    { label: 'Technology', value: project.tags.join(', ') },
                ]

                return (
                    <section
                        key={project.id}
                        id={sectionId}
                        className="snap-section work-page work-page--feature"
                        ref={el => { pageRefs.current[index] = el }}
                    >
                        <div className="work-page-content">
                            {/* Headline block */}
                            <div className="work-header">
                                {project.role && <span className="work-byline">{project.role}</span>}
                                <h2 className="work-title">{project.title}</h2>
                                {project.role && <p className="work-deck">{project.desc}</p>}
                                <div className="work-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="work-tag">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Image + copy */}
                            <div className={`work-main ${hasVisuals ? 'work-main--feature' : 'work-main--text'}`}>
                                {hasVisuals && <div className="work-feature-visual">
                                    <figure className="work-feature-cover">
                                        {project.image ? (
                                            <div className={`work-feature-image${project.imageSurface === 'paper' ? ' work-feature-image--paper' : ''}`}>
                                                <Image
                                                    src={project.image.src}
                                                    alt={project.image.alt}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 55vw"
                                                    className="work-feature-art"
                                                />
                                            </div>
                                        ) : (
                                            <div
                                                className="work-feature-image work-feature-image--placeholder"
                                                role="img"
                                                aria-label={`${project.title} main image placeholder`}
                                            />
                                        )}
                                        <figcaption className="work-caption">
                                            {project.image ? `Fig. 01 — ${project.title}` : 'Fig. 01 — Main image placeholder'}
                                        </figcaption>
                                    </figure>

                                    <div className="work-gallery" role="group" aria-label={`${project.title} supporting images`}>
                                        {gallery.map(image => (
                                            <figure className="work-gallery-item" key={image.id}>
                                                {image.src ? (
                                                    <div className={`work-gallery-image${project.imageSurface === 'paper' ? ' work-gallery-image--paper' : ''}`}>
                                                        <Image
                                                            src={image.src}
                                                            alt={image.alt ?? image.title}
                                                            fill
                                                            sizes="(max-width: 768px) 33vw, 18vw"
                                                            className={`work-gallery-art${image.fit === 'cover' ? ' work-gallery-art--cover' : ''}`}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div
                                                        className="work-gallery-image work-gallery-image--placeholder"
                                                        role="img"
                                                        aria-label={`${project.title} ${image.title}`}
                                                    />
                                                )}
                                                <figcaption className="work-gallery-caption">
                                                    <span>Fig. {image.id}</span>
                                                    {image.title}
                                                </figcaption>
                                            </figure>
                                        ))}
                                    </div>
                                </div>}

                                <div className="work-feature-copy">
                                    <p className="work-desc">{project.body}</p>
                                    <dl className="work-spec">
                                        {details.map(detail => (
                                            <div className="work-spec-row" key={detail.label}>
                                                <dt className="work-spec-label">{detail.label}</dt>
                                                <dd className="work-spec-value">{detail.value}</dd>
                                            </div>
                                        ))}
                                    </dl>

                                    {project.link && project.link !== '#' && (
                                        <a href={project.link} target="_blank" rel="noreferrer" className="work-link">
                                            {project.linkLabel ?? 'Read Full Story →'}
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Prev / Next — scrolls to the adjacent snap page, no separate carousel logic */}
                            <div className="work-nav">
                                <a href={prevHref} className="work-nav-link work-nav-prev">◀ {prevLabel}</a>
                                <a href={nextHref} className="work-nav-link work-nav-next">{nextLabel} ▶</a>
                            </div>

                        </div>
                    </section>
                )
            })}
        </>
    )
}