# Design Document: Adithya Portfolio

## Overview

This document describes the technical design for a premium, cinematic personal portfolio website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP, and React Three Fiber. The site features a deep black Apple-inspired aesthetic with electric blue accents, smooth scroll-triggered animations, and a modular 3D character placeholder system.

---

## Architecture

### Technology Stack

**Core Framework**
- Next.js 14 (App Router) with TypeScript
- React 18+
- Node.js 18+

**Styling & UI**
- Tailwind CSS 3.x with custom design tokens
- Lucide React for iconography
- Custom CSS for complex animations

**Animation Libraries**
- Framer Motion for component-level animations
- GSAP 3.x with ScrollTrigger plugin for scroll-driven sequences
- React Spring (optional) for physics-based interactions

**3D Graphics**
- React Three Fiber
- @react-three/drei for helpers and loaders
- Three.js (peer dependency)

**Development Tools**
- ESLint with TypeScript rules
- Prettier for code formatting
- Husky for pre-commit hooks (optional)

### Project Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Home page (all sections)
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx           # Dynamic project detail pages
│   ├── globals.css                # Tailwind imports and global styles
│   └── favicon.ico
├── components/
│   ├── 3d/
│   │   └── AvatarScene.tsx        # Modular 3D character component
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Achievements.tsx
│   │   ├── Certifications.tsx
│   │   ├── GitHub.tsx
│   │   ├── Resume.tsx
│   │   └── Contact.tsx
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── projects/
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectDetail.tsx
│   │   └── CategoryFilter.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       ├── Card.tsx
│       └── ContactForm.tsx
├── config/
│   └── portfolio.ts               # Configuration constants
├── data/
│   ├── projects.ts                # Project data array
│   └── certifications.ts          # Certification data array
├── lib/
│   └── utils.ts                   # Utility functions
└── types/
    └── index.ts                   # TypeScript type definitions
```

---

## Configuration System

### Configuration File (src/config/portfolio.ts)

```typescript
export const portfolioConfig = {
  personal: {
    name: "ADITHYA N H",
    title: "Software Developer / AI/ML Engineer",
    email: "adithya@example.com", // Placeholder
    github: "https://github.com/adithya", // Placeholder
    linkedin: "https://linkedin.com/in/adithya", // Placeholder
  },
  resume: {
    filePath: "/resume/adithya-nh-resume.pdf", // Placeholder
  },
  contact: {
    formEndpoint: null, // Backend endpoint URL when available
  },
  social: {
    github: "https://github.com/adithya",
    linkedin: "https://linkedin.com/in/adithya",
    email: "adithya@example.com",
  },
  avatar: {
    modelPath: null, // GLB/GLTF path when available
  },
} as const;

export type PortfolioConfig = typeof portfolioConfig;
```

### Project Data Structure (src/data/projects.ts)

```typescript
export interface Project {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  achievement?: string;
}

export type ProjectCategory = 
  | "Computer Vision" 
  | "Full-Stack" 
  | "AI/ML" 
  | "MLOps" 
  | "Data Science"
  | "IoT"
  | "Backend"
  | "Deep Learning";

export type ProjectStatus = "Completed" | "Ongoing" | "Experimental";

export const projects: Project[] = [
  {
    id: "1",
    slug: "wildguard-ai",
    name: "WildGuard AI",
    shortDescription: "AI-powered wildlife monitoring system",
    fullDescription: "An intelligent wildlife monitoring system using computer vision and AI to detect and track wildlife in natural habitats.",
    category: "Computer Vision",
    status: "Completed",
    tags: ["YOLOv8", "OpenCV", "Python", "AI"],
  },
  // ... 12 more projects
];
```

---

## Component Design

### 1. Navigation Component

**Purpose**: Fixed top navigation bar with smooth scrolling and responsive mobile menu.

**Key Features**:
- Fixed positioning with scroll-based backdrop blur
- Active section highlighting via scroll spy
- Smooth scroll to sections
- Mobile hamburger menu below 768px
- Transparent initial state, blurred background on scroll

**Implementation Approach**:
```typescript
// Navigation.tsx
- Use Framer Motion for scroll-based styling (useScroll hook)
- Implement IntersectionObserver for active section tracking
- Mobile menu: full-screen overlay with slide-in animation
- Links: Hero, About, Education, Skills, Projects, Experience, 
        Achievements, Certifications, GitHub, Resume, Contact
```

**Responsive Behavior**:
- Desktop: Horizontal nav links
- Tablet: Condensed nav links
- Mobile (<768px): Hamburger menu → full-screen drawer

---

### 2. Hero Section

**Purpose**: Full-viewport cinematic introduction with 3D character placeholder.

**Layout**:
```
┌─────────────────────────────────────────┐
│  [Nav Bar]                              │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────┐   ┌────────────────┐ │
│  │  ADITHYA NH │   │                │ │
│  │  Tagline    │   │  AvatarScene   │ │
│  │  Intro      │   │  (3D Space)    │ │
│  │  [Buttons]  │   │                │ │
│  │  [Icons]    │   │                │ │
│  └─────────────┘   └────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

**Left Side Content**:
- Name: "ADITHYA N H" (large, bold)
- Tagline: "Software Developer / AI/ML Engineer"
- Short introduction paragraph
- CTA buttons: "View Projects" (scroll), "Download Resume" (download)
- Social icons: GitHub, LinkedIn, Email

**Right Side Content**:
- AvatarScene component in prominent container
- Subtle glowing outline (electric blue)
- Atmospheric lighting effect

**Animations**:
- Text content: Staggered fade-in with Framer Motion
- AvatarScene: Fade in after text
- Buttons: Hover lift and glow effects

**Responsive**:
- Desktop: Side-by-side layout
- Mobile (<768px): Stacked vertically, AvatarScene below text

---

### 3. AvatarScene Component (3D)

**Purpose**: Modular React Three Fiber component for 3D character display with future GLB/GLTF support.

**Component Interface**:
```typescript
interface AvatarSceneProps {
  modelPath: string | null;
  className?: string;
}
```

**Implementation Logic**:
```
IF modelPath === null:
  RENDER animated placeholder (geometric shapes, particles, or wireframe)
  
IF modelPath !== null:
  LOAD GLB/GLTF using useGLTF from @react-three/drei
  RENDER loaded model with lighting and camera setup
```

**Placeholder Design**:
- Geometric abstract shapes (cubes, spheres, torus)
- Subtle rotation/floating animation
- Particle effects or wireframe aesthetic
- NO human face, stock image, or AI-generated character
- Glowing electric blue accents

**3D Scene Setup**:
```typescript
<Canvas>
  <PerspectiveCamera position={[0, 0, 5]} />
  <ambientLight intensity={0.5} />
  <spotLight position={[10, 10, 10]} angle={0.3} />
  {modelPath ? (
    <Model url={modelPath} />
  ) : (
    <PlaceholderGeometry />
  )}
  <OrbitControls enableZoom={false} />
</Canvas>
```

**Loading Strategy**:
- Lazy load with React.lazy or Next.js dynamic import
- Use `ssr: false` to prevent server-side rendering
- Suspense boundary with loading fallback

---

### 4. About Section

**Purpose**: Narrative introduction to Adithya's background and interests.

**Content Structure**:
- Section heading: "More About Me"
- 3-4 content blocks covering:
  - Academic background (CSE specializing in AI/ML at REVA University)
  - Technical interests (AI, ML, Full-Stack, Computer Vision)
  - Development philosophy
  - Career goals

**Animation**:
- ScrollTrigger: Fade in content blocks sequentially as section enters viewport

**Constraints**:
- NO academic performance metrics (CGPA, grades, rank)

---

### 5. Education Section

**Purpose**: Display educational credentials in a clean, structured format.

**Content**:
```
Institution: REVA University
Degree: Bachelor of Technology
Branch: Computer Science and Engineering
Specialisation: Artificial Intelligence and Machine Learning
Duration: 2023 – 2027
```

**Visual Design**:
- Card layout with icon
- Timeline style (optional)
- Electric blue accent line or border

**Animation**:
- ScrollTrigger: Slide in from left or fade in

**Constraints**:
- NO CGPA, GPA, percentage, rank, or academic awards
- NO fabricated institutions

---

### 6. Skills Section

**Purpose**: Display technical skills organized by category with visual tags.

**Categories & Technologies**:
```typescript
const skillsData = {
  "Programming": ["Python", "Java", "JavaScript", "TypeScript"],
  "Frontend": ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  "Backend": ["FastAPI", "Spring Boot", "REST APIs"],
  "AI & ML": ["Scikit-learn", "TensorFlow", "PyTorch", "Keras", "YOLOv8", "OpenCV"],
  "Database": ["PostgreSQL", "Supabase"],
  "Tools & Infrastructure": ["Git", "GitHub", "Prometheus", "Grafana", "DVC", 
                             "GitHub Actions", "Vercel", "Render"],
};
```

**Visual Design**:
- Badge/tag components for each skill
- Group by category with category headers
- Electric blue hover effect

**Animation**:
- ScrollTrigger: Staggered fade-in for skill tags within each category

**Constraints**:
- NO percentage bars, proficiency scores, or ring charts

---

### 7. Projects Section

**Purpose**: Showcase all 13 projects with filtering and detail navigation.

**Components**:
1. **CategoryFilter**: Interactive filter buttons
2. **ProjectCard Grid**: Responsive grid of project cards
3. **ProjectCard**: Individual project display

**ProjectCard Design**:
```
┌────────────────────────────────┐
│  Project Name                  │
│  Short description...          │
│                                │
│  [Tag] [Tag] [Tag]            │
│  Status: ● Completed           │
│                                │
│  [View Details] [GitHub] [Demo]│
└────────────────────────────────┘
```

**ProjectCard Props**:
```typescript
interface ProjectCardProps {
  project: Project;
}
```

**Category Filter**:
- Buttons for each category + "All"
- Active state styling
- Filter logic updates visible cards

**Grid Layout**:
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column

**Interactions**:
- Hover: Lift effect (translateY: -8px) + electric blue glow
- Click "View Details": Navigate to `/projects/[slug]`

**Animations**:
- ScrollTrigger: Staggered fade-in for cards

**Constraints**:
- NO fabricated GitHub URLs, live demo URLs, or performance metrics
- Project "Retina – The Third Eye": Add achievement note

---

### 8. Project Detail Page

**Purpose**: Dynamic route for expanded project information.

**Route**: `/projects/[slug]`

**Component Structure**:
```typescript
// app/projects/[slug]/page.tsx
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage({ params }) {
  const project = projects.find(p => p.slug === params.slug);
  return <ProjectDetail project={project} />;
}
```

**Content Sections**:
1. Project header with name and status badge
2. Full description
3. Tech stack tags
4. GitHub link (placeholder if not configured)
5. Live demo link (placeholder if not configured)
6. Achievement note (if applicable)
7. Back navigation link

**Layout**:
- Centered content container (max-w-4xl)
- Large typography
- Spacious padding

---

### 9. Experience Section

**Purpose**: Timeline of practical experience domains derived from project work.

**Content Structure**:
```typescript
const experienceDomains = [
  {
    title: "Full-Stack Application Development",
    description: "Built end-to-end web applications...",
  },
  {
    title: "AI/ML Model Development",
    description: "Developed and trained machine learning models...",
  },
  // ... 5 more domains
];
```

**Visual Design**:
- Vertical timeline with connecting line
- Timeline nodes with icons
- Content cards for each domain

**Animation**:
- ScrollTrigger: Sequential reveal (cascade down timeline)

**Constraints**:
- NO employer names, job titles, internships, or employment dates
- Content must be factually derived from project descriptions

---

### 10. Achievements Section

**Purpose**: Display verified achievements with room for future additions.

**Content**:
- One verified achievement card:
  - Title: "ThingQbator Cohort-9 – Ideation Stage Selection"
  - Associated project: "Retina – The Third Eye"
  
**Visual Design**:
- Achievement card with trophy/medal icon
- Empty placeholder slots for future achievements
- Placeholder message: "More achievements coming soon..."

**Constraints**:
- NO fabricated awards, rankings, or recognitions

---

### 11. Certifications Section

**Purpose**: Placeholder for future certifications with structured data support.

**Data Structure**:
```typescript
interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const certifications: Certification[] = [];
```

**Visual Design**:
- IF certifications.length === 0:
  - Display styled placeholder message
  - Icon + "Certifications will be listed here"
- ELSE:
  - Render certification cards in grid

**Constraints**:
- NO fabricated certifications

---

### 12. GitHub Section

**Purpose**: Link to GitHub profile with placeholder for repository list.

**Components**:
1. **GitHub Profile Button**: Prominent link to GitHub
2. **GitHubRepositories Component**: Reusable component for future repo display

**Visual Design**:
- Large "View GitHub Profile" button
- Icon + username display
- Placeholder frame for future repository cards

**Implementation Note**:
```typescript
// GitHubRepositories.tsx
interface GitHubRepositoriesProps {
  repositories: Repository[];
}

// Initially render with empty array
// Can be populated with GitHub API in future
```

**Constraints**:
- NO fabricated contribution graphs, commit counts, or star counts
- IF GitHub URL is placeholder: Show "configure profile link" state

---

### 13. Resume Section

**Purpose**: Resume download with preview placeholder.

**Components**:
1. **Download Button**: Triggers file download
2. **Resume Preview Frame**: Placeholder for PDF viewer

**Implementation**:
```typescript
// Resume Button
<a 
  href={portfolioConfig.resume.filePath}
  download
  className="resume-button"
>
  Download Resume
</a>
```

**Visual Design**:
- Prominent download button with icon
- Preview frame with placeholder message
- Responsive layout

**Constraints**:
- IF resume path is placeholder: Show "file not configured" tooltip
- Download button always visible

---

### 14. Contact Section

**Purpose**: Contact form and contact information display.

**Components**:
1. **Contact Info Display**: Email, GitHub, LinkedIn links
2. **ContactForm Component**: Message submission form

**Form Fields**:
```typescript
interface ContactFormData {
  name: string;        // Required
  email: string;       // Required, email format
  subject: string;     // Required
  message: string;     // Required
}
```

**Form Validation**:
- Client-side validation for all fields
- Email format validation with regex
- Inline error messages per field
- Submit button disabled until valid

**Form Submission Logic**:
```
IF portfolioConfig.contact.formEndpoint !== null:
  POST to formEndpoint
  SHOW success message on 200 response
  
ELSE:
  SHOW message: "Form backend not configured. Please email directly."
  PROVIDE email link
```

**Visual Design**:
- Two-column layout (form left, contact info right)
- Mobile: Stacked layout
- Electric blue focus states

**Accessibility**:
- Label elements linked to inputs
- ARIA attributes for validation messages
- Keyboard navigable

---

### 15. Footer

**Purpose**: Site-wide footer with navigation and social links.

**Content**:
- Site branding: "ADITHYA N H"
- Subtitle: "Software Developer | AI/ML Engineer"
- Copyright notice: "© 2024 Adithya N H. All rights reserved."
- Navigation links (same as header)
- Social icon links

**Layout**:
```
┌─────────────────────────────────────────┐
│  ADITHYA N H                            │
│  Software Developer | AI/ML Engineer    │
│                                         │
│  [Nav Links...]                         │
│  [Social Icons]                         │
│                                         │
│  © 2024 Adithya N H                     │
└─────────────────────────────────────────┘
```

**Responsive**:
- Desktop: Multi-column layout
- Mobile: Stacked single column

---

## Animation System

### Framer Motion Patterns

**Component Entry Animations**:
```typescript
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};
```

**Scroll-Based Styling** (Navigation):
```typescript
const { scrollY } = useScroll();
const navBackground = useTransform(
  scrollY,
  [0, 100],
  ["rgba(0,0,0,0)", "rgba(10,10,10,0.8)"]
);
```

### GSAP ScrollTrigger Patterns

**Section Reveal Animation**:
```typescript
useEffect(() => {
  gsap.from(".section-content", {
    scrollTrigger: {
      trigger: ".section-content",
      start: "top 80%",
      end: "top 20%",
      scrub: false,
      once: true,
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
  });
}, []);
```

**Staggered Items** (Skills, Projects):
```typescript
gsap.from(".skill-tag", {
  scrollTrigger: {
    trigger: ".skills-container",
    start: "top 70%",
  },
  opacity: 0,
  y: 20,
  stagger: 0.05,
  duration: 0.4,
});
```

### Reduced Motion Support

```typescript
// lib/utils.ts
export const getPrefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

// Apply conditionally
const shouldAnimate = !getPrefersReducedMotion();
```

---

## Design System

### Color Palette

```css
:root {
  --color-black: #000000;
  --color-black-soft: #0a0a0a;
  --color-charcoal: #111111;
  --color-charcoal-light: #1a1a1a;
  --color-white: #ffffff;
  --color-grey-light: #e5e5e5;
  --color-grey: #9ca3af;
  --color-blue-electric: #0070f3;
  --color-blue-glow: rgba(0, 112, 243, 0.4);
}
```

### Typography

```typescript
// tailwind.config.ts
fontFamily: {
  sans: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
},
fontSize: {
  'hero': ['4.5rem', { lineHeight: '1', fontWeight: '700' }],
  'h1': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
  'h2': ['2.25rem', { lineHeight: '1.3', fontWeight: '600' }],
  'h3': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
  'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
  'small': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
}
```

### Spacing Scale

```typescript
spacing: {
  'section': '8rem',      // Vertical section spacing
  'section-mobile': '4rem', // Mobile section spacing
  'container': '2rem',     // Container padding
}
```

### Breakpoints

```typescript
screens: {
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1536px',
}
```

### Interactive States

**Button Hover**:
```css
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px var(--color-blue-glow);
}
```

**Card Hover**:
```css
.project-card:hover {
  transform: translateY(-8px);
  border-color: var(--color-blue-electric);
  box-shadow: 0 20px 40px var(--color-blue-glow);
}
```

**Focus Ring** (Accessibility):
```css
*:focus-visible {
  outline: 2px solid var(--color-blue-electric);
  outline-offset: 2px;
}
```

---

## Performance Optimizations

### Image Optimization

```typescript
import Image from 'next/image';

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={800}
  height={600}
  loading="lazy"
  placeholder="blur"
  blurDataURL="data:image/..."
/>
```

### Code Splitting

**3D Component** (Heavy bundle):
```typescript
const AvatarScene = dynamic(() => import('@/components/3d/AvatarScene'), {
  ssr: false,
  loading: () => <div className="loading-placeholder">Loading 3D scene...</div>,
});
```

**Below-fold Sections**:
```typescript
const ContactSection = dynamic(() => import('@/components/sections/Contact'), {
  loading: () => <SectionSkeleton />,
});
```

### Font Loading

```typescript
// app/layout.tsx
import { GeistSans } from 'geist/font/sans';

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
```

### Script Loading

- Load animation libraries dynamically when sections enter viewport
- Defer non-critical scripts
- Use `next/script` with appropriate strategy

---

## SEO Implementation

### Metadata API (Next.js 14)

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: "Adithya N H – Software Developer & AI/ML Engineer",
  description: "Computer Science student specializing in AI/ML at REVA University. Portfolio showcasing full-stack development, machine learning, and computer vision projects.",
  openGraph: {
    title: "Adithya N H – Software Developer & AI/ML Engineer",
    description: "Portfolio of Adithya N H featuring AI/ML and full-stack projects",
    url: "https://adithya-portfolio.com", // Placeholder
    siteName: "Adithya N H Portfolio",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

### Semantic HTML Structure

```html
<body>
  <header>
    <nav>...</nav>
  </header>
  <main>
    <section id="hero">...</section>
    <section id="about">...</section>
    <!-- etc -->
  </main>
  <footer>...</footer>
</body>
```

### Sitemap Generation

```typescript
// app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = projects.map((project) => ({
    url: `https://adithya-portfolio.com/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: 'https://adithya-portfolio.com',
      lastModified: new Date(),
      priority: 1,
    },
    ...projectRoutes,
  ];
}
```

---

## Accessibility Features

### Keyboard Navigation

- All interactive elements focusable via Tab
- Skip to main content link
- Modal/drawer focus trap
- Escape key closes modals

### Screen Reader Support

- Semantic HTML tags
- ARIA labels for icon buttons
- ARIA live regions for form validation
- Alt text for all images

### Focus Management

```typescript
// Mobile menu focus trap
useEffect(() => {
  if (isOpen) {
    const firstFocusable = menuRef.current?.querySelector('button, a');
    firstFocusable?.focus();
  }
}, [isOpen]);
```

### Color Contrast

- Body text: 4.5:1 minimum (WCAG AA)
- Large text: 3:1 minimum
- Interactive elements: 3:1 minimum

---

## Type Definitions

### Core Types (src/types/index.ts)

```typescript
export interface Project {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  achievement?: string;
}

export type ProjectCategory = 
  | "Computer Vision" 
  | "Full-Stack" 
  | "AI/ML" 
  | "MLOps" 
  | "Data Science"
  | "IoT"
  | "Backend"
  | "Deep Learning";

export type ProjectStatus = "Completed" | "Ongoing" | "Experimental";

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ExperienceDomain {
  id: string;
  title: string;
  description: string;
  icon?: string;
}
```

---

## Testing Strategy

### Unit Tests

- Component rendering tests (React Testing Library)
- Utility function tests (Jest)
- Form validation logic tests

### Integration Tests

- Navigation scroll behavior
- Form submission flow
- Filter functionality

### Visual Regression Tests (Optional)

- Screenshot comparisons for critical sections
- Use Playwright or Chromatic

### Accessibility Tests

- Automated checks with axe-core
- Keyboard navigation tests
- Screen reader compatibility

---

## Deployment

### Build Configuration

```json
// package.json scripts
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  }
}
```

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://adithya-portfolio.com
CONTACT_FORM_ENDPOINT=https://api.example.com/contact
```

### Hosting Options

- **Vercel** (Recommended): Zero-config Next.js deployment
- **Netlify**: Alternative with similar features
- **Custom**: Node.js server with PM2

### CI/CD Pipeline

1. Lint and type check
2. Run tests
3. Build production bundle
4. Deploy to staging
5. Run E2E tests
6. Deploy to production

---

## Future Enhancements

### Phase 2 Features

1. **3D Character Model**: Replace placeholder with actual GLB/GLTF model
2. **Blog Section**: MDX-based blog with syntax highlighting
3. **Dark/Light Mode Toggle**: User-selectable theme preference
4. **Contact Form Backend**: Implement serverless function for form submission
5. **GitHub Integration**: Fetch real repository data via GitHub API
6. **Analytics**: Add privacy-focused analytics (Plausible or Umami)

### Performance Targets

- Lighthouse Performance: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

---

## Components and Interfaces

### Core Component Hierarchy

```
App Layout (layout.tsx)
├── Navigation
├── Main Content (page.tsx)
│   ├── Hero Section
│   │   ├── HeroContent (text, buttons, icons)
│   │   └── AvatarScene (3D component)
│   ├── About Section
│   ├── Education Section
│   ├── Skills Section
│   ├── Projects Section
│   │   ├── CategoryFilter
│   │   └── ProjectCard[] (grid)
│   ├── Experience Section
│   ├── Achievements Section
│   ├── Certifications Section
│   ├── GitHub Section
│   │   └── GitHubRepositories
│   ├── Resume Section
│   └── Contact Section
│       ├── ContactInfo
│       └── ContactForm
└── Footer
```

### Component Interfaces

#### Navigation Component
```typescript
interface NavigationProps {
  className?: string;
}

interface NavLink {
  label: string;
  href: string;
  id: string;
}
```

#### AvatarScene Component
```typescript
interface AvatarSceneProps {
  modelPath: string | null;
  className?: string;
}
```

#### ProjectCard Component
```typescript
interface ProjectCardProps {
  project: Project;
  onViewDetails: (slug: string) => void;
}
```

#### CategoryFilter Component
```typescript
interface CategoryFilterProps {
  categories: ProjectCategory[];
  activeCategory: ProjectCategory | "All";
  onCategoryChange: (category: ProjectCategory | "All") => void;
}
```

#### ContactForm Component
```typescript
interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
  formEndpoint: string | null;
}

interface ContactFormState {
  data: ContactFormData;
  errors: Partial<Record<keyof ContactFormData, string>>;
  isSubmitting: boolean;
  submitStatus: "idle" | "success" | "error" | "no-backend";
}
```

#### Button Component
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  href?: string; // If provided, renders as link
}
```

#### Badge Component
```typescript
interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "status" | "tech";
  status?: ProjectStatus;
}
```

#### Card Component
```typescript
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  glowOnHover?: boolean;
}
```

---

## Data Models

### Project Model
```typescript
interface Project {
  id: string;                    // Unique identifier
  slug: string;                   // URL-friendly identifier
  name: string;                   // Display name
  shortDescription: string;       // Brief summary (1-2 sentences)
  fullDescription: string;        // Extended description (multiple paragraphs)
  category: ProjectCategory;      // Primary category for filtering
  status: ProjectStatus;          // Current project status
  tags: string[];                 // Technology/skill tags
  githubUrl?: string;             // Optional GitHub repository link
  liveUrl?: string;               // Optional live demo link
  achievement?: string;           // Optional achievement note
}

type ProjectCategory = 
  | "Computer Vision" 
  | "Full-Stack" 
  | "AI/ML" 
  | "MLOps" 
  | "Data Science"
  | "IoT"
  | "Backend"
  | "Deep Learning";

type ProjectStatus = "Completed" | "Ongoing" | "Experimental";
```

### Certification Model
```typescript
interface Certification {
  id: string;                    // Unique identifier
  name: string;                  // Certification title
  issuer: string;                // Issuing organization
  date: string;                  // Date obtained (YYYY-MM format)
  credentialUrl?: string;        // Optional verification link
}
```

### Experience Domain Model
```typescript
interface ExperienceDomain {
  id: string;                    // Unique identifier
  title: string;                 // Domain name
  description: string;           // Domain description
  icon?: string;                 // Optional icon identifier
}
```

### Contact Form Data Model
```typescript
interface ContactFormData {
  name: string;                  // Required, min 2 chars
  email: string;                 // Required, valid email format
  subject: string;               // Required, min 5 chars
  message: string;               // Required, min 10 chars
}
```

### Configuration Model
```typescript
interface PortfolioConfig {
  personal: {
    name: string;
    title: string;
    email: string;
    github: string;
    linkedin: string;
  };
  resume: {
    filePath: string;
  };
  contact: {
    formEndpoint: string | null;
  };
  social: {
    github: string;
    linkedin: string;
    email: string;
  };
  avatar: {
    modelPath: string | null;
  };
}
```

### Validation Rules

#### Project Data
- `slug` must be lowercase, kebab-case, unique
- `shortDescription` max 200 characters
- `tags` array must contain at least 1 item
- `githubUrl` and `liveUrl` must be valid URLs or undefined

#### Contact Form
- `name` must be 2-100 characters
- `email` must match regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- `subject` must be 5-200 characters
- `message` must be 10-2000 characters

#### Configuration
- All URLs must be valid HTTPS URLs or placeholders
- `filePath` must start with `/` or be a valid relative path
- `modelPath` must end with `.glb` or `.gltf` when non-null

---

## Error Handling

### Client-Side Error Handling

#### Form Validation Errors
```typescript
// ContactForm validation
const validateContactForm = (data: ContactFormData): FormErrors => {
  const errors: FormErrors = {};
  
  if (!data.name || data.name.length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  
  if (!data.email || !isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  
  if (!data.subject || data.subject.length < 5) {
    errors.subject = "Subject must be at least 5 characters";
  }
  
  if (!data.message || data.message.length < 10) {
    errors.message = "Message must be at least 10 characters";
  }
  
  return errors;
};
```

#### 3D Model Loading Errors
```typescript
// AvatarScene error boundary
const AvatarScene = ({ modelPath }: AvatarSceneProps) => {
  const [error, setError] = useState<string | null>(null);
  
  const handleLoadError = (err: Error) => {
    console.error("Failed to load 3D model:", err);
    setError("Unable to load 3D model. Displaying placeholder.");
    // Fall back to placeholder
  };
  
  if (error) {
    return <PlaceholderGeometry />;
  }
  
  // Load model with error handling
};
```

#### Network Errors (Form Submission)
```typescript
const handleSubmit = async (data: ContactFormData) => {
  try {
    const response = await fetch(formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    setSubmitStatus("success");
  } catch (err) {
    console.error("Form submission failed:", err);
    setSubmitStatus("error");
    setErrorMessage("Failed to send message. Please try again or email directly.");
  }
};
```

#### Missing Configuration Errors
```typescript
// Resume button with missing file handling
const ResumeButton = () => {
  const { filePath } = portfolioConfig.resume;
  
  if (!filePath || filePath.includes("placeholder")) {
    return (
      <button disabled title="Resume file not yet configured">
        Download Resume (Coming Soon)
      </button>
    );
  }
  
  return <a href={filePath} download>Download Resume</a>;
};
```

### Error Boundaries

#### Global Error Boundary
```typescript
// app/error.tsx (Next.js error boundary)
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);
  
  return (
    <div className="error-container">
      <h2>Something went wrong</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

#### 3D Component Error Boundary
```typescript
// Wrap AvatarScene in error boundary
<ErrorBoundary
  fallback={<PlaceholderGeometry />}
  onError={(error) => console.error("AvatarScene error:", error)}
>
  <AvatarScene modelPath={modelPath} />
</ErrorBoundary>
```

### Graceful Degradation

1. **3D Model Loading**: Fall back to placeholder if model fails to load
2. **Contact Form**: Display email link if form backend unavailable
3. **Resume Download**: Show "coming soon" state if file not configured
4. **GitHub Profile**: Display placeholder state if URL not configured
5. **Images**: Use Next.js Image with placeholder blur for progressive loading
6. **Animations**: Disable animations if `prefers-reduced-motion` is active

### User-Facing Error Messages

- **Form Validation**: Inline error messages below each field
- **Network Errors**: Toast notification or inline message
- **Missing Configuration**: Helpful placeholder text (e.g., "Configure your GitHub URL")
- **404 Errors**: Custom 404 page with navigation back to home

---

## Correctness Properties

This design implements a static portfolio website without complex business logic, so formal correctness properties focus on configuration integrity, navigation consistency, and data display accuracy.

### Property 1: Configuration Consistency
**Statement**: All personal links and contact information displayed across the site SHALL reference the values defined in the central configuration file.

**Validates: Requirements 1.7, 19.1, 19.2**

**Category**: Data Integrity

**Testing Approach**: Check that GitHub, LinkedIn, and email links in Navigation, Hero, Contact, and Footer components all resolve to the same configured values.

---

### Property 2: Navigation Completeness
**Statement**: The Navigation component SHALL contain anchor links to all major sections defined in the requirements, and each link SHALL correctly scroll to its corresponding section.

**Validates: Requirements 3.2, 3.4**

**Category**: User Interface Consistency

**Testing Approach**: Verify that clicking each navigation link scrolls to the correct section ID and that all 11 required sections are linked.

---

### Property 3: Project Data Completeness
**Statement**: The Projects section SHALL display all 13 projects from the data file, and each ProjectCard SHALL include all required fields (name, description, tags, status, category).

**Validates: Requirements 8.1, 8.2**

**Category**: Data Display Integrity

**Testing Approach**: Count rendered project cards and verify that each card renders all required fields from the project data structure.

---

### Property 4: Filter Consistency
**Statement**: WHEN a category filter is active, the Projects section SHALL display only projects matching that category, and WHEN no filter is active, all projects SHALL be visible.

**Validates: Requirements 8.3**

**Category**: User Interaction Correctness

**Testing Approach**: Apply each category filter and verify that only projects with that category are rendered; reset filter and verify all 13 projects appear.

---

### Property 5: Responsive Breakpoint Compliance
**Statement**: At mobile viewport widths (< 768px), the Navigation SHALL render as a hamburger menu, and the Hero section SHALL stack content vertically.

**Validates: Requirements 2.8, 3.5, 4.9**

**Category**: Responsive Design Integrity

**Testing Approach**: Test at breakpoints 320px, 768px, 1024px, and 1280px; verify layout transformations occur at correct thresholds.

---

### Property 6: Form Validation Integrity
**Statement**: The Contact form SHALL prevent submission when any required field is empty OR when the email field contains an invalid format, AND SHALL display appropriate error messages.

**Validates: Requirements 14.4, 14.5**

**Category**: Input Validation

**Testing Approach**: Attempt form submission with missing fields and invalid email formats; verify that submission is blocked and error messages are displayed.

---

### Property 7: Accessibility Focus Compliance
**Statement**: All interactive elements (buttons, links, form inputs) SHALL be keyboard-accessible and SHALL display a visible focus indicator meeting WCAG 2.1 AA contrast requirements.

**Validates: Requirements 20.2, 20.4**

**Category**: Accessibility

**Testing Approach**: Tab through all interactive elements and verify focus rings are visible with sufficient contrast (3:1 minimum).

---

### Property 8: Reduced Motion Compliance
**Statement**: WHEN the user has enabled `prefers-reduced-motion`, all scroll-triggered and hover animations SHALL be disabled while content remains fully visible.

**Validates: Requirements 2.7, 16.7**

**Category**: Accessibility & User Preference

**Testing Approach**: Enable `prefers-reduced-motion` in browser settings and verify that GSAP ScrollTrigger animations and Framer Motion transitions do not execute.

---

### Property 9: AvatarScene Modularity
**Statement**: The AvatarScene component SHALL accept a `modelPath` prop, SHALL render a placeholder when `modelPath` is null, and SHALL load the specified GLB/GLTF model when `modelPath` is a valid string.

**Validates: Requirements 4.5, 4.6, 4.7**

**Category**: Component Modularity

**Testing Approach**: Render AvatarScene with `modelPath={null}` and verify placeholder appears; render with a valid GLB path and verify model loads.

---

### Property 10: Static Generation Completeness
**Statement**: The build process SHALL generate static pages for the home route and all 13 dynamic project detail routes at `/projects/[slug]`.

**Validates: Requirements 8.4**

**Category**: Build Integrity

**Testing Approach**: Run `next build` and verify that 14 static HTML pages are generated (1 home + 13 project pages).

---

## Summary

This design document provides a comprehensive technical blueprint for the Adithya Portfolio website, covering architecture, component design, animation systems, design tokens, performance optimizations, accessibility features, and correctness properties. The modular, configuration-driven architecture ensures maintainability and allows for future enhancements without requiring significant refactoring.
