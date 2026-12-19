# Requirements Document

## Introduction

This document specifies the requirements for a premium, cinematic, interactive personal portfolio website for Adithya N H — a Computer Science and Engineering student specialising in AI/ML at REVA University with expertise in Artificial Intelligence, Machine Learning, Full-Stack Development, Computer Vision, and Software Engineering.

The website is a Next.js + TypeScript application with a deep black Apple-inspired design, Framer Motion and GSAP animations, and a modular architecture that reserves a dedicated slot for a future 3D digital human model (GLB/GLTF) in the hero section without rendering any placeholder human face.

---

## Glossary

- **Portfolio_Site**: The complete Next.js portfolio web application described by this document.
- **AvatarScene**: A modular React Three Fiber component that renders the 3D character placeholder and will host the owner's GLB/GLTF model when it becomes available.
- **Hero_Section**: The full-screen first viewport of the Portfolio_Site containing the owner's name, tagline, introduction, CTAs, and the AvatarScene on the right.
- **Project_Card**: A UI card component that displays a project's name, short description, tech tags, category, status, and action buttons.
- **Project_Detail_Page**: A dedicated Next.js page rendered for each project with expanded information.
- **Navigation**: The top navigation bar that provides links to all major sections.
- **Contact_Form**: The HTML form in the Contact section that accepts user input and displays submission feedback.
- **Resume_Button**: A downloadable anchor element pointing to a configurable resume file path.
- **Category_Filter**: An interactive UI control that filters the Project Showcase by technology category.
- **ScrollTrigger**: The GSAP ScrollTrigger plugin that drives scroll-based animation sequences.
- **Reduced_Motion**: The `prefers-reduced-motion` media query used to disable non-essential animations.
- **SEO_Metadata**: The collection of `<title>`, meta description, Open Graph tags, and structured data placed in the document `<head>`.
- **Config_File**: A single TypeScript constants file that centralises all personal links, file paths, and configurable values.
- **Status_Badge**: A visual tag on a Project_Card indicating whether the project is Completed, Ongoing, or Experimental.

---

## Requirements

### Requirement 1: Project Initialisation and Technology Stack

**User Story:** As a developer maintaining the portfolio, I want the project bootstrapped with the correct technology stack, so that all features can be built on a stable, consistent foundation.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL be built with Next.js (App Router), TypeScript, and Tailwind CSS as the core stack.
2. THE Portfolio_Site SHALL include Framer Motion and GSAP (with ScrollTrigger plugin) as animation libraries.
3. THE Portfolio_Site SHALL include React Three Fiber and @react-three/drei as dependencies to support the AvatarScene component.
4. THE Portfolio_Site SHALL include Lucide React for iconography.
5. THE Portfolio_Site SHALL resolve all TypeScript compilation errors and ESLint warnings before each production build.
6. THE Portfolio_Site SHALL use a clean folder architecture with components organised by feature or section under `src/components/`.
7. THE Config_File SHALL be located at `src/config/portfolio.ts` and SHALL export all personal links, resume file path, and social handles as typed constants.

---

### Requirement 2: Global Design System

**User Story:** As a visitor, I want a visually consistent premium experience across every section, so that the site feels professional and cohesive.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL use a deep black (`#000000` or `#0a0a0a`) background as the global base colour.
2. THE Portfolio_Site SHALL use charcoal (`#111111` to `#1a1a1a`) for alternate section backgrounds.
3. THE Portfolio_Site SHALL use white (`#ffffff`) and light grey (`#e5e5e5`) as the primary text colours.
4. THE Portfolio_Site SHALL use electric blue (`#0070f3` or similar) exclusively for accents, hover states, and interactive highlights.
5. THE Portfolio_Site SHALL use a premium sans-serif font family (e.g. Inter or Geist) loaded via `next/font`.
6. THE Portfolio_Site SHALL apply consistent section padding, typographic scale, and spacing tokens defined in `tailwind.config.ts`.
7. WHEN a user activates `prefers-reduced-motion`, THE Portfolio_Site SHALL disable all non-essential motion animations while preserving layout and content.
8. THE Portfolio_Site SHALL be fully responsive across mobile (≥320 px), tablet (≥768 px), and desktop (≥1280 px) breakpoints.

---

### Requirement 3: Navigation

**User Story:** As a visitor, I want a minimal top navigation bar that links to every section, so that I can jump directly to any part of the portfolio.

#### Acceptance Criteria

1. THE Navigation SHALL render as a fixed top bar visible on all viewport sizes.
2. THE Navigation SHALL contain anchor links to: Hero, About, Education, Skills, Projects, Experience, Achievements, Certifications, GitHub, Resume, and Contact sections.
3. WHEN a visitor scrolls past a section boundary, THE Navigation SHALL update the active link to reflect the current section.
4. WHEN a visitor clicks a Navigation anchor link, THE Portfolio_Site SHALL smooth-scroll to the target section.
5. WHEN the viewport width is below 768 px, THE Navigation SHALL collapse into a hamburger menu that expands into a full-screen or drawer overlay.
6. WHEN the Navigation is in its initial position at the top of the page, THE Navigation SHALL be transparent; WHEN the visitor scrolls down, THE Navigation SHALL apply a subtle backdrop blur and semi-transparent background.

---

### Requirement 4: Hero Section

**User Story:** As a visitor, I want a full-screen cinematic hero section that immediately communicates Adithya's identity and expertise, so that I understand who he is within seconds.

#### Acceptance Criteria

1. THE Hero_Section SHALL occupy the full viewport height (`100vh`) on initial page load.
2. THE Hero_Section SHALL display on its left side: the name "ADITHYA N H" in a large, bold heading; the tagline "Software Developer / AI/ML Engineer"; a short introduction paragraph; a "View Projects" button that scrolls to the Projects section; a "Download Resume" button that triggers a file download via Resume_Button; and icon links to GitHub, LinkedIn, and Email using Lucide React icons.
3. THE Hero_Section SHALL display on its right side the AvatarScene component occupying a visually prominent container with a subtle glowing outline and atmospheric lighting effect.
4. THE AvatarScene component SHALL render a lightweight animated placeholder (e.g. geometric or particle-based) that communicates "3D character space" without displaying any human face, stock photo, or AI-generated image.
5. THE AvatarScene component SHALL be located at `src/components/3d/AvatarScene.tsx` and SHALL accept a `modelPath` prop of type `string | null` so that a GLB/GLTF model can be loaded in the future by passing its path without redesigning the Hero_Section.
6. WHEN `modelPath` is `null`, THE AvatarScene SHALL render the animated placeholder.
7. WHEN `modelPath` is a non-null string, THE AvatarScene SHALL load the GLB/GLTF file at that path using `@react-three/drei`'s `useGLTF` loader.
8. THE Hero_Section text content SHALL animate in on initial load using Framer Motion staggered entry transitions.
9. WHEN viewport width is below 768 px, THE Hero_Section SHALL stack left and right content vertically, with the AvatarScene below the text content.

---

### Requirement 5: About Me Section

**User Story:** As a visitor, I want to learn about Adithya's background, education context, technical interests, development philosophy, and career goals, so that I can assess his profile.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include an About section with the heading "More About Me".
2. THE About section SHALL describe Adithya N H as a Computer Science and Engineering student specialising in AI/ML at REVA University.
3. THE About section SHALL cover the following topics: academic background, technical interests (AI, ML, Full-Stack, Computer Vision), development philosophy, and career interests.
4. THE About section SHALL not state, imply, or display any CGPA, grades, rank, or academic performance metric.
5. WHEN the About section enters the viewport, THE Portfolio_Site SHALL animate its content blocks into view using ScrollTrigger.

---

### Requirement 6: Education Section

**User Story:** As a visitor, I want to see Adithya's education details clearly presented, so that I can verify his academic background.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include an Education section with the following facts rendered as a structured card or timeline entry:
   - Institution: REVA University
   - Degree: Bachelor of Technology
   - Branch: Computer Science and Engineering
   - Specialisation: Artificial Intelligence and Machine Learning
   - Duration: 2023 – 2027
2. THE Education section SHALL NOT display any CGPA, GPA, percentage, rank, honours, or academic award.
3. THE Education section SHALL NOT invent any additional educational institutions or qualifications.
4. WHEN the Education section enters the viewport, THE Portfolio_Site SHALL animate its card into view using ScrollTrigger or Framer Motion.

---

### Requirement 7: Technical Skills Section

**User Story:** As a visitor, I want to browse Adithya's technical skills organised by category, so that I can quickly assess his technology stack.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a Skills section displaying skills in the following exact categories with the listed technologies:
   - **Programming**: Python, Java, JavaScript, TypeScript
   - **Frontend**: React, Next.js, HTML, CSS, Tailwind CSS
   - **Backend**: FastAPI, Spring Boot, REST APIs
   - **AI & ML**: Scikit-learn, TensorFlow, PyTorch, Keras, YOLOv8, OpenCV
   - **Database**: PostgreSQL, Supabase
   - **Tools & Infrastructure**: Git, GitHub, Prometheus, Grafana, DVC, GitHub Actions, Vercel, Render
2. THE Skills section SHALL display each skill as a tag or badge; it SHALL NOT display any percentage bar, ring chart, or numeric proficiency score.
3. WHEN the Skills section enters the viewport, THE Portfolio_Site SHALL animate skill tags in using a staggered scroll-triggered entrance.

---

### Requirement 8: Project Showcase Section

**User Story:** As a visitor, I want to browse all 13 of Adithya's projects with filtering and detail views, so that I can evaluate his work deeply.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a Projects section displaying all 13 projects listed below as Project_Cards:

   | # | Name | Category | Status |
   |---|------|----------|--------|
   | 1 | WildGuard AI | Computer Vision / AI | Completed |
   | 2 | PolicySevak AI | Full-Stack / AI | Completed |
   | 3 | NeuroMail | Full-Stack / AI | Completed |
   | 4 | Autonomous Network AI | MLOps / AI | Completed |
   | 5 | Retina – The Third Eye | Computer Vision / AI | Ongoing |
   | 6 | Smart AQI Health Impact Analysis System | Data Science / ML | Completed |
   | 7 | Intelligent Noise Pattern & Pollution Monitor | IoT / ML | Completed |
   | 8 | Geospatial File Measurement API | Backend / API | Completed |
   | 9 | Crop Recommendation System | ML | Completed |
   | 10 | Face Detection System | Computer Vision | Completed |
   | 11 | MNIST Digit Recognition | Deep Learning | Completed |
   | 12 | CIFAR-10 Image Classification | Deep Learning | Completed |
   | 13 | Boston Housing Prediction | ML / Deep Learning | Completed |

2. EACH Project_Card SHALL display: project name, a short accurate description, tech stack tags, a Status_Badge (Completed / Ongoing / Experimental), a "View Details" button, a GitHub link placeholder, and a Live Demo placeholder.
3. THE Projects section SHALL include a Category_Filter bar allowing visitors to filter cards by category; WHEN no filter is active, all 13 cards SHALL be visible.
4. WHEN a visitor clicks "View Details", THE Portfolio_Site SHALL navigate to a dedicated Project_Detail_Page at the route `/projects/[slug]`.
5. EACH Project_Detail_Page SHALL display: project name, full description, all tech tags, status, a GitHub link placeholder, a Live Demo placeholder, and a back-navigation link.
6. THE Portfolio_Site SHALL NOT display any invented GitHub repository URLs, live demo URLs, accuracy metrics, benchmark results, or quantitative performance figures on any Project_Card or Project_Detail_Page.
7. THE Portfolio_Site SHALL mark project "Retina – The Third Eye" with an achievement note referencing ThingQbator Cohort-9 Ideation Stage Selection.
8. WHEN Project_Cards enter the viewport, THE Portfolio_Site SHALL animate them in using staggered scroll-triggered transitions.
9. WHEN a visitor hovers over a Project_Card, THE Portfolio_Site SHALL apply a subtle lift and glow hover interaction.

---

### Requirement 9: Experience Section

**User Story:** As a visitor, I want to see Adithya's practical experience areas presented as a timeline, so that I can understand his technical depth without being misled by fabricated employment history.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include an Experience section presenting the following seven experience domains as a vertical timeline:
   - Full-Stack Application Development
   - AI/ML Model Development
   - Computer Vision and Object Detection
   - MLOps and Model Deployment
   - Network Monitoring and Anomaly Detection
   - IoT-Based Monitoring Projects
   - Team-Based Project Development
2. EACH timeline entry SHALL describe the domain with a brief factual summary derived from the project work listed in Requirement 8.
3. THE Experience section SHALL NOT invent, imply, or display any employer name, job title, internship, work contract, or employment date.
4. WHEN the Experience timeline enters the viewport, THE Portfolio_Site SHALL animate each entry sequentially using ScrollTrigger.

---

### Requirement 10: Achievements Section

**User Story:** As a visitor, I want to see Adithya's verified achievements displayed clearly, so that I can trust the information presented.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include an Achievements section containing exactly one verified achievement card:
   - **Achievement**: ThingQbator Cohort-9 – Ideation Stage Selection
   - **Associated Project**: Retina – The Third Eye
2. THE Achievements section SHALL include visually reserved empty card slots or a placeholder message indicating that additional achievements will be added over time.
3. THE Portfolio_Site SHALL NOT invent, display, or imply any achievement, award, rank, scholarship, or recognition beyond the one listed in criterion 1.

---

### Requirement 11: Certifications Section

**User Story:** As a visitor, I want to see Adithya's certifications, so that I can confirm his formal learning.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a Certifications section.
2. WHEN no certifications have been added, THE Certifications section SHALL display a styled placeholder UI indicating that certifications will be listed here.
3. THE Certifications section SHALL be architected to accept certification objects (name, issuer, date, credential URL) from a data array in the Config_File or a co-located data file.
4. THE Portfolio_Site SHALL NOT fabricate, display, or imply any certification name, issuing body, or credential identifier.

---

### Requirement 12: GitHub Activity Section

**User Story:** As a visitor, I want to visit Adithya's GitHub profile and see his public repositories, so that I can review his open-source contributions.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a GitHub section with a prominent button linking to Adithya's GitHub profile URL as configured in the Config_File.
2. THE GitHub section SHALL include a reusable `GitHubRepositories` component designed to list repositories sourced from a data array.
3. THE GitHub section SHALL NOT display any fabricated contribution graphs, commit counts, star counts, or activity statistics.
4. WHEN the GitHub profile URL in the Config_File is a placeholder, THE GitHub section SHALL render the button with a visually distinct "configure profile link" state rather than a broken link.

---

### Requirement 13: Resume Section

**User Story:** As a visitor, I want to download or preview Adithya's resume, so that I can share or review it offline.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a Resume section containing a Resume_Button labelled "Download Resume" that initiates a file download.
2. THE Resume_Button SHALL reference the resume file path defined in the Config_File, so that updating the file path requires changing only one value.
3. THE Resume section SHALL include a resume preview placeholder (e.g. a styled frame) that describes where the resume preview will appear once a PDF is configured.
4. WHEN the resume file path in the Config_File is a placeholder, THE Resume_Button SHALL remain visible but SHALL display a tooltip or label indicating that the resume file has not yet been configured.

---

### Requirement 14: Contact Section

**User Story:** As a visitor, I want to send Adithya a message and find his contact channels, so that I can reach out about collaboration or opportunities.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a Contact section with the heading "Let's Build Something Together."
2. THE Contact section SHALL display: an Email link, a GitHub link, and a LinkedIn link, all sourced from the Config_File.
3. THE Contact section SHALL include a Contact_Form with the following fields: Name (required, text), Email (required, email format), Subject (required, text), Message (required, textarea).
4. WHEN a visitor submits the Contact_Form with any required field empty, THE Contact_Form SHALL display inline validation error messages without submitting the form.
5. WHEN a visitor enters an invalid email format, THE Contact_Form SHALL display a field-level error message.
6. WHEN the Contact_Form is submitted successfully via a connected backend, THE Contact_Form SHALL display a success confirmation message.
7. WHEN the Contact_Form does not have a connected backend, THE Contact_Form SHALL NOT display a fake success message; instead THE Contact_Form SHALL display a message directing the visitor to use the email link directly.
8. THE Contact_Form SHALL be built in a way that allows a backend submission endpoint URL to be configured via the Config_File without changing the component logic.

---

### Requirement 15: Footer

**User Story:** As a visitor reaching the bottom of the page, I want a clean footer with navigation and social links, so that I can easily navigate or connect.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a Footer displaying: "ADITHYA N H", the subtitle "Software Developer | AI/ML Engineer", a copyright notice with the current year, navigation anchor links to all major sections, and social icon links to GitHub, LinkedIn, and Email.
2. ALL social links in the Footer SHALL be sourced from the Config_File.
3. THE Footer SHALL NOT repeat, invent, or contradict any personal information beyond what is specified in this document.

---

### Requirement 16: Animations and Interactions

**User Story:** As a visitor, I want smooth, cinematic animations that enhance the narrative flow of the page, so that the experience feels premium without being distracting.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL use Framer Motion for component-level entry animations including staggered text reveals and fade-in transitions.
2. THE Portfolio_Site SHALL use GSAP ScrollTrigger for scroll-driven section animations including timeline reveals, skill tag entrances, and project card sequences.
3. WHEN a visitor hovers over a Project_Card, THE Portfolio_Site SHALL apply a subtle vertical lift (translateY) and a soft electric blue glow to the card border.
4. THE Navigation SHALL animate its background and blur on scroll using Framer Motion `useScroll`.
5. THE Portfolio_Site SHALL implement smooth page-level scrolling (CSS `scroll-behavior: smooth` or Lenis).
6. THE Portfolio_Site SHALL NOT implement animations that cause cumulative layout shift (CLS > 0.1) or block the main thread for more than 50 ms.
7. WHEN `prefers-reduced-motion` is active, THE Portfolio_Site SHALL suppress all scroll-triggered and hover animations while preserving static layout and content visibility.

---

### Requirement 17: Performance

**User Story:** As a visitor on any device or connection, I want the portfolio to load quickly and scroll smoothly, so that slow performance does not undermine the premium impression.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL use `next/image` for all raster images to enable automatic optimisation, lazy loading, and responsive sizing.
2. THE Portfolio_Site SHALL lazy-load the AvatarScene component using `React.lazy` and `Suspense` or Next.js `dynamic` import with `ssr: false` to prevent server-side render failures.
3. THE Portfolio_Site SHALL lazy-load below-the-fold sections using Next.js dynamic imports where the component bundle size exceeds 20 KB.
4. THE Portfolio_Site SHALL target a Lighthouse Performance score of 90 or above on desktop.
5. THE Portfolio_Site SHALL NOT load any unused third-party script that increases Time to Interactive by more than 500 ms.

---

### Requirement 18: SEO and Metadata

**User Story:** As a potential employer or collaborator searching online, I want the portfolio to appear correctly in search results and link previews, so that it looks professional when shared.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL define a `<title>` of "Adithya N H – Software Developer & AI/ML Engineer" using Next.js Metadata API.
2. THE Portfolio_Site SHALL define a meta description of 150–160 characters summarising Adithya's profile.
3. THE Portfolio_Site SHALL include Open Graph tags: `og:title`, `og:description`, `og:type`, and `og:url`.
4. THE Portfolio_Site SHALL use semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`) throughout the layout.
5. THE Portfolio_Site SHALL include a `sitemap.xml` generated or configured via Next.js.
6. THE Portfolio_Site SHALL include a `robots.txt` that permits all crawlers to index all public pages.
7. THE Portfolio_Site SHALL provide a favicon configured in the Next.js App Router `app/favicon.ico` path.

---

### Requirement 19: Configuration and Maintainability

**User Story:** As Adithya maintaining the portfolio over time, I want all personal data, links, and content centralised in configuration files, so that updates require minimal code changes.

#### Acceptance Criteria

1. THE Config_File at `src/config/portfolio.ts` SHALL export at minimum: GitHub URL, LinkedIn URL, email address, resume file path, and contact form submission endpoint (nullable).
2. ALL social links and personal URLs across the entire Portfolio_Site SHALL be sourced exclusively from the Config_File; hardcoded URLs SHALL NOT appear in component files.
3. THE project data for all 13 projects SHALL be defined in a co-located data file at `src/data/projects.ts` and SHALL be imported by the Projects section and Project_Detail_Page components.
4. THE certification data SHALL be defined in a data file at `src/data/certifications.ts` as an array that is initially empty or contains placeholder entries.
5. WHEN any data file is updated, the corresponding UI section SHALL reflect the update without requiring changes to component logic.

---

### Requirement 20: Accessibility

**User Story:** As a visitor using assistive technology, I want the portfolio to be navigable and readable, so that I am not excluded from the experience.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL provide descriptive `alt` attributes on all `<img>` and `next/image` elements.
2. THE Navigation hamburger menu SHALL be operable via keyboard (Tab, Enter, Escape).
3. THE Contact_Form fields SHALL each have an associated `<label>` element linked by `htmlFor` / `id`.
4. ALL interactive elements (buttons, links, form controls) SHALL have a visible focus ring that meets WCAG 2.1 AA contrast requirements.
5. THE Portfolio_Site SHALL use sufficient colour contrast for all body text against its background, meeting WCAG 2.1 AA (minimum 4.5:1 for normal text).
