# Feivel Qutby — Portfolio

A newspaper-inspired personal portfolio for **Feivel Qutby**, an iOS developer and coding mentor. The site presents selected projects, mentorship experience, technical skills, and ways to get in touch.

Built with Next.js 16, React 19, TypeScript, GSAP, and custom CSS.

[GitHub](https://github.com/FeivelQutby) · [LinkedIn](https://www.linkedin.com/in/feivel-qutby/) · [Email](mailto:feivelint@gmail.com)

## Highlights

- Newspaper and gazette-inspired visual design
- Full-screen scroll-snap sections
- GSAP entrance and scroll animations
- Responsive desktop, tablet, and mobile layouts
- Dedicated sections for mentorship and selected projects
- Project galleries powered by Next.js Image optimization
- Downloadable resume
- Direct links to GitHub, LinkedIn, email, and TestFlight

## Selected Work

| Project | Description | Technology |
| --- | --- | --- |
| [BuddyGuard](https://github.com/FeivelQutby/BuddyGuard) | iOS safety app for finding nearby safe places and reaching support | SwiftUI, Firebase, MapKit, WatchKit |
| MangGO | IoT and computer vision system for mango grading | ESP32, BLE, Core ML, iPhone |
| Tumpuak | Tilt-to-balance Nasi Padang game for iPhone | Gyroscope, Haptics, 2D Illustration |
| JASTIP | Board game with a real-time SwiftUI companion app | SwiftUI, Firebase, Vision, Core Motion |
| Padu | Shared expense tracking app for couples | SwiftUI, Firebase, Share Extension |

## Mentorship

The portfolio also documents Feivel's mentoring work at Timedoor Academy, including:

- 120+ students taught directly
- 200+ learners reached across the wider program
- Curriculum-aligned lesson plans
- Hands-on programming exercises
- Project and exam-based progress tracking

## Tech Stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [GSAP](https://gsap.com/) and ScrollTrigger
- Custom CSS
- Next.js Image optimization

## Getting Started

### Requirements

- Node.js 20.9 or later
- npm

### Installation

```bash
git clone https://github.com/FeivelQutby/porto-feivel.git
cd porto-feivel
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```text
app/
  layout.tsx          # Root layout and metadata
  page.tsx            # Main page composition
Components/
  Hero.tsx            # Masthead, profile, and navigation
  Mentorship.tsx      # Teaching and mentoring experience
  Projects.tsx        # Selected project data and sections
  Footer.tsx          # Skills, services, and contact links
public/
  BuddyGuard/         # BuddyGuard project images
  MangGO/             # MangGO project images
  Tumpuak/            # Tumpuak project images
  profile.jpg         # Profile portrait
  paper.jpg           # Paper texture
  resume.pdf          # Downloadable resume
styles/
  globals.css         # Global styles and responsive layout
```

## Assets

Static images and the resume PDF are stored in `public/`. They can be referenced directly in the app using paths such as `/profile.jpg` or `/resume.pdf`.

## Contact

- Email: [feivelint@gmail.com](mailto:feivelint@gmail.com)
- GitHub: [github.com/FeivelQutby](https://github.com/FeivelQutby)
- LinkedIn: [linkedin.com/in/feivel-qutby](https://www.linkedin.com/in/feivel-qutby/)
