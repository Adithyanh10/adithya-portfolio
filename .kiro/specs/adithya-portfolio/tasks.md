# Implementation Plan: Adithya Portfolio

## Overview

Implementation of a premium, cinematic personal portfolio website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP, and React Three Fiber. The site features a deep black Apple-inspired aesthetic with electric blue accents, smooth scroll-triggered animations, and a modular 3D character placeholder system.

---

## Tasks

### Phase 1: Project Setup & Configuration

- [x] 1.1 Initialize Next.js 14 project with TypeScript
  - Create new Next.js project using `create-next-app` with App Router
  - Set up TypeScript configuration and ESLint
  - Create initial folder structure (`src/app`, `src/components`, `src/config`, `src/data`, `src/lib`, `src/types`)
  - _Requirements: 1.1, 1.6_

- [x] 1.2 Install and configure core dependencies
  - Install Next.js 14, React 18+, TypeScript
  - Install Tailwind CSS 3.x and configure
  - Install Framer Motion, GSAP (with ScrollTrigger), React Three Fiber, @react-three/drei, Three.js
  - Install Lucide React for icons
  - Install development dependencies (ESLint, Prettier)
  - Verify all TypeScript compilation errors resolved
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 1.3 Create configuration system
  - Create `src/config/portfolio.ts` exporting portfolio constants
  - Define TypeScript types for PortfolioConfig with personal info, resume path, contact endpoint, social links, avatar model path
  - Add GitHub URL, LinkedIn URL, email address, resume file path placeholders
  - Export as typed constants (const assertion)
  - _Requirements: 1.7, 19.1, 19.2_

- [x] 1.4 Create project data file
  - Create `src/data/projects.ts` with Project interface and projects array
  - Define ProjectCategory and ProjectStatus types
  - Add all 13 projects with correct data (name, slug, descriptions, category, status, tags)
  - Include achievement note for "Retina – The Third Eye" project
  - _Requirements: 8.1, 8.2, 19.3_

- [x] 1.5 Create certifications data file
  - Create `src/data/certifications.ts` with Certification interface
  - Initialize empty certifications array (ready for future additions)
  - Export types for reuse
  - _Requirements: 11.3, 19.4_

- [x] 1.6 Create core type definitions
  - Create `src/types/index.ts` with all TypeScript interfaces
  - Define Project, Certification, ContactFormData, ExperienceDomain types
  - Define ProjectCategory and ProjectStatus enums/types
  - Add validation types for forms
  - _Requirements: 1.1_

- [x] 1.7 Set up Tailwind CSS design system
  - Configure `tailwind.config.ts` with custom design tokens
  - Define color palette (black, charcoal, white, grey, electric blue)
  - Define typography scale (hero, h1, h2, h3, body, small)
  - Define spacing scale and breakpoints (sm, md, lg, xl, 2xl)
  - Set up custom utilities for animations and effects
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

- [x] 1.8 Create global styles and utilities
  - Create `src/app/globals.css` with Tailwind directives
  - Add global CSS reset and base styles
  - Create `src/lib/utils.ts` with utility functions (getPrefersReducedMotion, cn for class merging, etc.)
  - Set up smooth scrolling behavior
  - _Requirements: 2.5, 2.6, 16.5_

- [x] 1.9 Set up font loading
  - Configure premium sans-serif font (Geist or Inter) using Next.js font module
  - Load font in root layout
  - Apply to HTML element via CSS variable
  - _Requirements: 2.5_

- [x] 1.10 Checkpoint - Verify project setup
  - Run `npm run build` and verify no TypeScript errors
  - Run `npm run lint` and verify no ESLint warnings
  - Verify all configuration files are correctly structured
  - Ask the user if questions arise.

---

### Phase 2: Reusable UI Components

- [x] 2.1 Create Button component
  - Create `src/components/ui/Button.tsx` with variants (primary, secondary, outline)
  - Support sizes (sm, md, lg) and icon slots
  - Implement hover states with electric blue glow
  - Support `href` prop to render as link
  - Add focus ring styling for accessibility
  - _Requirements: 2.4, 20.4_

- [x] 2.2 Create Badge component
  - Create `src/components/ui/Badge.tsx` for status and tech tags
  - Support variants (default, status, tech)
  - Display ProjectStatus badges (Completed, Ongoing, Experimental) with appropriate colors
  - _Requirements: 8.2, 2.3_

- [x] 2.3 Create Card component
  - Create `src/components/ui/Card.tsx` for reusable card containers
  - Support `hoverable` prop for interactive cards
  - Support `glowOnHover` prop for electric blue glow effect
  - Implement hover lift animation (translateY)
  - _Requirements: 8.9, 2.3_

- [x] 2.4 Create Input component
  - Create `src/components/ui/Input.tsx` for form inputs
  - Support text, email, and textarea variants
  - Add focus ring styling and placeholder support
  - _Requirements: 14.3, 20.3_

- [x] 2.5 Create Label component
  - Create `src/components/ui/Label.tsx` for form labels
  - Implement `htmlFor` linking to input ids
  - Add required indicator styling
  - _Requirements: 14.3, 20.3_

- [x] 2.6 Create form validation utilities
  - Create `src/lib/validation.ts` with form validation functions
  - Implement validateContactForm with field-level validation
  - Add email format validation using regex
  - Add error message generation
  - _Requirements: 14.4, 14.5_

---

### Phase 3: Navigation & Layout

- [x] 3.1 Create Navigation component
  - Create `src/components/layout/Navigation.tsx` as fixed top navigation
  - Render anchor links to all 11 sections (Hero, About, Education, Skills, Projects, Experience, Achievements, Certifications, GitHub, Resume, Contact)
  - Implement smooth scroll-to behavior using anchor links
  - Add scroll spy to highlight active section
  - Implement scroll-based background blur using Framer Motion useScroll
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.6_

- [x] 3.2 Create mobile menu for Navigation
  - Add hamburger button that appears below 768px
  - Implement full-screen drawer/overlay menu
  - Add slide-in animation for mobile menu
  - Implement focus trap and keyboard navigation (Escape to close)
  - Ensure all navigation links work in mobile menu
  - _Requirements: 3.5, 20.2_

- [x] 3.3 Create Footer component
  - Create `src/components/layout/Footer.tsx`
  - Display site branding (ADITHYA N H, Software Developer | AI/ML Engineer)
  - Display copyright notice with current year
  - Render navigation links from same list as header
  - Render social icon links sourced from portfolio config
  - Responsive layout (multi-column desktop, stacked mobile)
  - _Requirements: 15.1, 15.2, 15.3_

- [x] 3.4 Create root layout
  - Create `src/app/layout.tsx` with root metadata
  - Implement SEO metadata (title, description, Open Graph tags)
  - Apply font variable and global styles
  - Render Navigation, main content slot, and Footer
  - Set up Metadata API for static title and description
  - _Requirements: 2.5, 18.1, 18.2, 18.3_

- [x] 3.5 Checkpoint - Verify navigation and layout
  - Verify Navigation renders all 11 links correctly
  - Test smooth scroll to each section (use temporary sections)
  - Test mobile menu on viewport < 768px
  - Verify Footer displays all content
  - Ask the user if questions arise.

---

### Phase 4: Hero Section

- [x] 4.1 Create AvatarScene 3D component
  - Create `src/components/3d/AvatarScene.tsx` using React Three Fiber
  - Accept `modelPath` prop (string | null)
  - Implement placeholder geometry (rotating cubes, particles, or wireframe)
  - Set up Canvas, lights, camera with proper positioning
  - Implement lazy loading with React.lazy and Suspense
  - Add error boundary for graceful fallback to placeholder
  - _Requirements: 4.3, 4.4, 4.5, 4.6, 4.7, 17.2_

- [x] 4.2 Add GLB/GLTF model loading to AvatarScene
  - Use @react-three/drei useGLTF loader to load model from modelPath
  - Implement model positioning and scaling
  - Add error handling to fall back to placeholder if model fails
  - Support future model switching via modelPath prop changes
  - _Requirements: 4.7, 4.1, 4.6_

- [x] 4.3 Add lighting and atmospheric effects to AvatarScene
  - Set up ambient light and spot light for scene
  - Add glowing outline effect using post-processing or border styling
  - Implement subtle rotation/floating animation for placeholder
  - _Requirements: 4.3, 4.4_

- [x] 4.4 Create Hero section component
  - Create `src/components/sections/Hero.tsx`
  - Layout: Left side text content, right side AvatarScene
  - Render name (ADITHYA N H), tagline, introduction paragraph
  - Create CTA buttons: "View Projects" (scroll to Projects section), "Download Resume" (href to resume file)
  - Render social icon links (GitHub, LinkedIn, Email) using Lucide icons
  - Pull data from portfolio config
  - _Requirements: 4.1, 4.2, 4.5, 4.8_

- [x] 4.5 Add animations to Hero section
  - Implement staggered fade-in entrance animation using Framer Motion
  - Animate text content with stagger effect
  - Animate AvatarScene after text
  - Apply reduced motion support via getPrefersReducedMotion utility
  - _Requirements: 4.8, 16.1, 2.7_

- [x] 4.6 Make Hero section responsive
  - Desktop (≥768px): Side-by-side layout
  - Mobile (<768px): Stack vertically with AvatarScene below text
  - Adjust typography sizes for mobile (responsive text scaling)
  - Ensure AvatarScene maintains proper aspect ratio
  - _Requirements: 4.9, 2.8_

- [x] 4.7 Create home page and wire Hero section
  - Create `src/app/page.tsx` as main home page
  - Import and render Hero section
  - Set up container and section styling
  - Ensure full viewport height for hero
  - _Requirements: 4.1_

- [x] 4.8 Checkpoint - Verify Hero section
  - Verify Hero section displays correctly on desktop and mobile
  - Test smooth scroll to other sections
  - Test Resume button downloads (or shows tooltip if path is placeholder)
  - Verify animations play (if `prefers-reduced-motion` disabled)
  - Ask the user if questions arise.

---

### Phase 5: Content Sections - About & Education

- [x] 5.1 Create About section component
  - Create `src/components/sections/About.tsx`
  - Render heading "More About Me"
  - Create content blocks covering: academic background, technical interests, development philosophy, career goals
  - Include factual information about CSE specialization in AI/ML at REVA University
  - Layout content blocks for readability
  - _Requirements: 5.2, 5.3_

- [x] 5.2 Add animations to About section
  - Implement ScrollTrigger to fade in content blocks sequentially as section enters viewport
  - Apply staggered animation effect
  - Respect reduced motion preference
  - _Requirements: 5.5, 16.2, 2.7_

- [x] 5.3 Create Education section component
  - Create `src/components/sections/Education.tsx`
  - Display degree information: REVA University, B.Tech, CSE, AI/ML specialization, 2023–2027
  - Use card or timeline entry format with icon
  - Apply electric blue accent line or border
  - _Requirements: 6.1_

- [x] 5.4 Add animations to Education section
  - Implement ScrollTrigger slide-in or fade-in animation
  - Apply smooth entrance from left or top
  - Respect reduced motion preference
  - _Requirements: 6.4, 16.2, 2.7_

- [x] 5.5 Wire About and Education sections to home page
  - Import and render About section in page.tsx
  - Import and render Education section in page.tsx
  - Ensure proper section spacing and container styling
  - Add section IDs for navigation anchors
  - _Requirements: 5.1, 6.1, 3.2_

---

### Phase 6: Skills Section

- [x] 6.1 Create skills data structure
  - Create `src/data/skills.ts` with SkillCategory and Skill types
  - Organize skills by categories: Programming, Frontend, Backend, AI & ML, Database, Tools & Infrastructure
  - Add all specified technologies under each category
  - Export as typed array
  - _Requirements: 7.1_

- [x] 6.2 Create Skills section component
  - Create `src/components/sections/Skills.tsx`
  - Render category headers and skill tags/badges
  - Use Badge components from UI library
  - Display all skills organized by category
  - Responsive grid layout for skill tags
  - _Requirements: 7.1, 7.2_

- [x] 6.3 Add animations to Skills section
  - Implement ScrollTrigger with staggered fade-in for skill tags
  - Stagger tags within each category
  - Apply reduced motion support
  - _Requirements: 7.3, 16.2, 2.7_

- [x] 6.4 Wire Skills section to home page
  - Import and render Skills section in page.tsx
  - Add section ID for navigation
  - Ensure proper spacing
  - _Requirements: 7.1, 3.2_

---

### Phase 7: Projects Section - Components & Infrastructure

- [x] 7.1 Create CategoryFilter component
  - Create `src/components/projects/CategoryFilter.tsx`
  - Extract unique categories from projects data
  - Render filter buttons ("All" + each category)
  - Track active category state
  - Support category change callback
  - _Requirements: 8.3_

- [x] 7.2 Create ProjectCard component
  - Create `src/components/projects/ProjectCard.tsx`
  - Display: project name, short description, tech tags, Status badge
  - Add "View Details" button linking to `/projects/[slug]`
  - Add GitHub and Live Demo placeholder links/buttons
  - Implement hover effect with lift and electric blue glow
  - _Requirements: 8.2, 8.9_

- [x] 7.3 Create Projects section component
  - Create `src/components/sections/Projects.tsx`
  - Render heading
  - Import CategoryFilter and render above card grid
  - Render ProjectCard components in responsive grid (3 cols desktop, 2 cols tablet, 1 col mobile)
  - Implement filter logic to show/hide cards based on selected category
  - Import projects from data file
  - _Requirements: 8.1, 8.3, 8.8, 2.8_

- [x] 7.4 Add animations to Projects section
  - Implement ScrollTrigger with staggered fade-in for ProjectCards
  - Apply subtle entrance animations to each card
  - Respect reduced motion preference
  - _Requirements: 8.8, 16.2, 2.7_

- [x] 7.5 Create project detail page structure
  - Create `src/app/projects/[slug]/page.tsx` as dynamic route
  - Implement generateStaticParams to generate all 13 project pages at build time
  - Create `src/components/projects/ProjectDetail.tsx` component
  - Display project info: name, full description, tech tags, status, achievement note (if applicable)
  - Add GitHub and Live Demo placeholder buttons
  - Add back navigation link to projects section
  - _Requirements: 8.4, 8.5, 8.6, 17.1_

- [x] 7.6 Wire Projects section to home page
  - Import and render Projects section in page.tsx
  - Add section ID for navigation
  - Ensure grid layout and spacing
  - _Requirements: 8.1, 3.2_

---

### Phase 8: Experience, Achievements & Certifications Sections

- [x] 8.1 Create experience data structure
  - Create `src/data/experience.ts` with ExperienceDomain type
  - Define 7 experience domains: Full-Stack Development, AI/ML, Computer Vision, MLOps, Network Monitoring, IoT, Team-Based Development
  - Add descriptions for each based on project work
  - _Requirements: 9.1_

- [x] 8.2 Create Experience section component
  - Create `src/components/sections/Experience.tsx`
  - Render vertical timeline with connecting line
  - Render timeline nodes with icons and content cards
  - Implement responsive layout (vertical desktop, stacked mobile)
  - _Requirements: 9.1, 9.2_

- [x] 8.3 Add animations to Experience section
  - Implement ScrollTrigger sequential reveal animation
  - Cascade animation down timeline as section enters viewport
  - Respect reduced motion preference
  - _Requirements: 9.4, 16.2, 2.7_

- [x] 8.4 Create Achievements section component
  - Create `src/components/sections/Achievements.tsx`
  - Display one verified achievement card: "ThingQbator Cohort-9 – Ideation Stage Selection" for Retina project
  - Add trophy/medal icon
  - Render empty placeholder slots or message for future achievements
  - _Requirements: 10.1, 10.2_

- [x] 8.5 Create Certifications section component
  - Create `src/components/sections/Certifications.tsx`
  - Import certifications from data file
  - IF certifications.length === 0: render styled placeholder message
  - ELSE: render certification cards in grid
  - Placeholder text: "Certifications will be listed here"
  - _Requirements: 11.1, 11.2_

- [x] 8.6 Wire Experience, Achievements, and Certifications sections to home page
  - Import and render all three sections in page.tsx
  - Add section IDs for navigation
  - Ensure proper spacing between sections
  - _Requirements: 9.1, 10.1, 11.1, 3.2_

---

### Phase 9: GitHub & Resume Sections

- [x] 9.1 Create GitHub section component
  - Create `src/components/sections/GitHub.tsx`
  - Render prominent "View GitHub Profile" button
  - Pull GitHub URL from portfolio config
  - Add GitHub icon using Lucide React
  - Render placeholder frame for future repository list
  - _Requirements: 12.1, 12.2_

- [x] 9.2 Create GitHubRepositories component
  - Create `src/components/projects/GitHubRepositories.tsx` as reusable component
  - Accept repositories array prop
  - Render repository cards with name, description, stars, URL
  - Initially render with empty array (placeholder UI)
  - _Requirements: 12.2_

- [x] 9.3 Create Resume section component
  - Create `src/components/sections/Resume.tsx`
  - Render "Download Resume" button using portfolio config filePath
  - Implement download via `<a href={filePath} download />`
  - Render preview frame placeholder
  - Add tooltip or label if resume path is placeholder
  - _Requirements: 13.1, 13.2, 13.3_

- [x] 9.4 Wire GitHub and Resume sections to home page
  - Import and render GitHub section in page.tsx
  - Import and render Resume section in page.tsx
  - Add section IDs for navigation
  - Ensure proper spacing
  - _Requirements: 12.1, 13.1, 3.2_

---

### Phase 10: Contact Section

- [x] 10.1 Create ContactForm component
  - Create `src/components/ui/ContactForm.tsx`
  - Render form with fields: name (text), email (email), subject (text), message (textarea)
  - Link each field to Label component
  - Implement client-side validation using validation utilities
  - Display inline error messages for each field
  - _Requirements: 14.2, 14.3, 14.4, 14.5, 20.3_

- [x] 10.2 Implement form submission logic
  - Add state for form data, errors, submission status
  - Validate on blur and on submit
  - Block submission if form is invalid
  - IF formEndpoint configured: POST to endpoint with error handling
  - IF formEndpoint null: display message directing to email link
  - Display success/error feedback messages
  - _Requirements: 14.6, 14.7, 14.8_

- [x] 10.3 Create Contact section component
  - Create `src/components/sections/Contact.tsx`
  - Render heading "Let's Build Something Together"
  - Display contact info (email link, GitHub link, LinkedIn link) from config
  - Render ContactForm component
  - Layout: form on left, contact info on right (stacked mobile)
  - _Requirements: 14.1, 14.2_

- [x] 10.4 Add accessibility to Contact section
  - Ensure all form inputs have associated labels
  - Add focus rings to inputs and buttons
  - Ensure error messages linked to fields via aria-invalid and aria-describedby
  - Support keyboard navigation through form
  - _Requirements: 14.3, 20.2, 20.3, 20.4_

- [x] 10.5 Wire Contact section to home page
  - Import and render Contact section in page.tsx
  - Add section ID for navigation
  - Ensure proper spacing
  - _Requirements: 14.1, 3.2_

---

### Phase 11: Performance & Optimization

- [x] 11.1 Implement Next.js Image optimization
  - Replace any raster images with next/image component
  - Configure lazy loading and responsive sizing
  - Add placeholder blur images where applicable
  - _Requirements: 17.1_

- [x] 11.2 Lazy load below-fold sections
  - Create dynamic imports for sections that appear below the fold
  - Use Next.js dynamic import with ssr: false where needed
  - Add Suspense boundaries with loading fallback components
  - Target: lazy load any section components over 20 KB
  - _Requirements: 17.3_

- [x] 11.3 Optimize 3D component loading
  - Verify AvatarScene uses dynamic import with ssr: false
  - Add Suspense boundary around AvatarScene in Hero
  - Implement loading placeholder while 3D scene loads
  - _Requirements: 17.2, 4.1_

- [x] 11.4 Optimize font loading
  - Verify font uses next/font module
  - Ensure font is preloaded via CSS variable
  - Check font files are optimized
  - _Requirements: 2.5_

- [x] 11.5 Review and optimize bundle size
  - Run build and check bundle analysis
  - Identify large dependencies that can be code-split
  - Implement code splitting for heavy libraries (GSAP, Framer Motion)
  - Target Lighthouse Performance score of 90+
  - _Requirements: 17.1, 17.4, 17.5_

---

### Phase 12: SEO & Metadata

- [x] 12.1 Implement metadata with Next.js Metadata API
  - Set `<title>` to "Adithya N H – Software Developer & AI/ML Engineer" in root layout metadata
  - Set meta description (150-160 chars) summarizing profile
  - Add Open Graph tags (og:title, og:description, og:type, og:url)
  - _Requirements: 18.1, 18.2, 18.3_

- [x] 12.2 Generate sitemap
  - Create `src/app/sitemap.ts` using Next.js MetadataRoute
  - Include home page (priority 1) and all 13 project pages
  - Set appropriate lastModified dates
  - Verify sitemap.xml is generated at build time
  - _Requirements: 18.5_

- [x] 12.3 Create robots.txt
  - Create `public/robots.txt`
  - Configure to permit all crawlers for all public pages
  - _Requirements: 18.6_

- [x] 12.4 Set up favicon
  - Create or add favicon at `app/favicon.ico`
  - Verify favicon is configured in Next.js App Router
  - Test favicon appears in browser tab
  - _Requirements: 18.7_

- [x] 12.5 Use semantic HTML throughout
  - Audit all components for semantic HTML5 elements
  - Use `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>` appropriately
  - Ensure page structure is properly hierarchical
  - _Requirements: 18.4_

---

### Phase 13: Accessibility & Interactions

- [x] 13.1 Add alt attributes to all images
  - Add descriptive `alt` attributes to all `<img>` and `next/image` elements
  - Ensure alt text accurately describes image content
  - Use empty alt="" for decorative images
  - _Requirements: 20.1_

- [x] 13.2 Implement focus management
  - Verify all interactive elements (buttons, links, inputs) are keyboard focusable
  - Add visible focus rings to all interactive elements
  - Ensure focus order is logical (Tab through page)
  - Add focus trap to mobile menu
  - _Requirements: 20.2, 20.4_

- [x] 13.3 Ensure color contrast compliance
  - Verify body text meets 4.5:1 contrast ratio against background (WCAG AA)
  - Verify large text meets 3:1 contrast ratio
  - Verify interactive elements meet 3:1 contrast ratio
  - Test focus rings meet contrast requirements
  - _Requirements: 20.5_

- [x] 13.4 Implement reduced motion support
  - Add getPrefersReducedMotion() utility calls to all animation implementations
  - Conditionally disable GSAP ScrollTrigger animations when prefers-reduced-motion is active
  - Conditionally disable Framer Motion animations when prefers-reduced-motion is active
  - Verify all content remains visible even with animations disabled
  - _Requirements: 2.7, 16.7_

- [x] 13.5 Implement smooth page scrolling
  - Set CSS `scroll-behavior: smooth` in globals.css
  - Alternative: integrate Lenis for physics-based smooth scroll
  - Test smooth scroll works across all browsers
  - _Requirements: 16.5_

- [x] 13.6 Add hover interactions
  - Implement ProjectCard hover lift and glow (translateY + electric blue border/shadow)
  - Implement button hover states with lift and glow
  - Ensure hover states respect reduced motion preference
  - _Requirements: 8.9, 16.3, 16.4_

---

### Phase 14: Testing & Cross-Browser Verification

- [x] 14.1 Test responsive design across breakpoints
  - Test at 320px (mobile), 768px (tablet), 1024px (desktop), 1280px (desktop XL)
  - Verify Navigation hamburger menu appears below 768px
  - Verify Hero section stacks vertically on mobile
  - Verify all grid layouts adapt correctly
  - _Requirements: 2.8, 3.5, 4.9_

- [x] 14.2 Test navigation and smooth scrolling
  - Click each of 11 navigation links and verify scroll to correct section
  - Verify active section is highlighted while scrolling
  - Test mobile menu hamburger opens/closes
  - Test Escape key closes mobile menu
  - _Requirements: 3.3, 3.4, 3.6_

- [x] 14.3 Test project filtering and project details
  - Apply each category filter and verify correct projects display
  - Reset filter and verify all 13 projects appear
  - Click "View Details" on each project and verify detail page renders
  - Verify project slug URLs are correct
  - _Requirements: 8.3, 8.4, 8.5_

- [x] 14.4 Test contact form validation and submission
  - Try submitting with empty fields and verify error messages
  - Try submitting with invalid email and verify error message
  - Fill form correctly and verify success message or backend error message
  - Test that form disables submit button while invalid
  - _Requirements: 14.4, 14.5, 14.6, 14.7_

- [x] 14.5 Test resume download and configuration
  - Click "Download Resume" button and verify file downloads
  - If resume path is placeholder, verify button shows "coming soon" or tooltip
  - Test GitHub and LinkedIn links open in new tabs
  - _Requirements: 13.1, 13.2, 13.4, 12.1_

- [x] 14.6 Test animations and reduced motion
  - Verify all animations play when prefers-reduced-motion is disabled
  - Enable prefers-reduced-motion in browser settings and verify animations are disabled
  - Verify all content is visible even with animations disabled
  - Verify scroll-based animations don't fire
  - _Requirements: 16.1, 16.2, 16.3, 16.4, 16.6, 16.7, 2.7_

- [x] 14.7 Test accessibility
  - Use keyboard to navigate entire page (Tab through all elements)
  - Verify focus rings are visible on all interactive elements
  - Test screen reader with NVDA or similar (read headings, links, form labels)
  - Verify all images have meaningful alt text
  - Run axe-core accessibility checker
  - _Requirements: 20.1, 20.2, 20.3, 20.4, 20.5_

- [x] 14.8 Test performance metrics
  - Run Lighthouse report on desktop and mobile
  - Target Performance score of 90+
  - Check First Contentful Paint (< 1.5s)
  - Check Cumulative Layout Shift (< 0.1)
  - Check Time to Interactive (< 3.5s)
  - _Requirements: 17.1, 17.4_

- [x] 14.9 Test cross-browser compatibility
  - Verify portfolio sections, navigation, projects, and contact form in Chrome, Firefox, WebKit (Safari engine), and Edge
  - Verify mobile navigation and content using iPhone Safari and Pixel Chrome device emulation
  - 3D AvatarScene cross-browser verification is set aside per user request
  - Physical iOS and Android devices were not available; mobile checks use browser emulation
  - _Requirements: 2.6, 2.8_

- [x] 14.10 Test SEO and metadata
  - Verify title, description, canonical URL, Open Graph, and Twitter metadata in the rendered page
  - Verify the generated Open Graph image, sitemap.xml, and robots.txt locally
  - Live social crawler preview requires deployment with a real `NEXT_PUBLIC_SITE_URL`; current local URL is the placeholder domain
  - _Requirements: 18.1, 18.2, 18.3, 18.5, 18.6_

- [x] 14.11 Test configuration system
  - Temporarily change portfolio name and resume path and verify updates in the hero and resume link; restore original values
  - Temporarily change a project name and verify it updates in Projects and the detail page; restore original data
  - Verify null contact endpoint and avatar model use their fallback UI without browser errors
  - _Requirements: 1.7, 19.1, 19.2, 19.3_

---

### Phase 15: Final Integration & Deployment

- [x] 15.1 Verify all TypeScript types and no compilation errors
  - Run `npm run build` and verify no TypeScript errors
  - Run `npm run type-check` and verify all types are correct
  - Run `npm run lint` and verify no ESLint warnings
  - _Requirements: 1.5_

- [x] 15.2 Run final build and test locally
  - Run `npm run build` to create production build
  - Run `npm run start` to test production build locally
  - Verify all pages load and animations work
  - Verify build output is optimized
  - _Requirements: 1.5, 17.1, 17.4_

- [x] 15.3 Document deployment instructions
  - Create README.md with setup and build instructions
  - Document configuration options (how to update portfolio.config.ts)
  - Document how to add projects, certifications, and certifications
  - Document how to replace 3D model (GLB/GLTF file)
  - Document environment variables needed (if any)
  - _Requirements: 1.7, 19.1, 19.3_

- [x] 15.4 Prepare for deployment
  - Ensure all configuration values are placeholder-safe
  - Verify no hardcoded URLs or personal information in code
  - Ensure error handling is in place for misconfigured values
  - Create .env.example file with template values
  - _Requirements: 1.3, 19.1, 19.2_

- [ ] 15.5 Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
  - Run accessibility checker one final time
  - Run Lighthouse audit one final time
  - Verify all 20 requirements are met

---

## Notes

- **Configuration-driven**: All personal data, links, and content are centralized in `src/config/portfolio.ts` and data files. Update configuration only without modifying component code.
- **Lazy Loading**: Sections below the fold and the 3D AvatarScene component are lazy-loaded for optimal performance.
- **Accessibility First**: All interactive elements are keyboard-accessible, have visible focus indicators, and meet WCAG 2.1 AA color contrast requirements.
- **Responsive Design**: Layout adapts seamlessly across mobile (320px), tablet (768px), and desktop (1280px) breakpoints.
- **Animation System**: Uses Framer Motion for component-level animations and GSAP ScrollTrigger for scroll-driven sequences. All animations respect `prefers-reduced-motion` user preference.
- **3D Modularity**: AvatarScene component accepts `modelPath` prop and displays placeholder geometry when null, allowing future GLB/GLTF model integration without redesign.
- **SEO-Optimized**: Includes metadata API setup, semantic HTML, sitemap generation, and robots.txt configuration.
- **Testing**: All sections include responsive, accessibility, and interaction testing. Performance targets: Lighthouse 90+, First Contentful Paint < 1.5s, CLS < 0.1.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.6"] },
    { "id": 1, "tasks": ["1.3", "1.4", "1.5", "1.7", "1.8", "1.9"] },
    { "id": 2, "tasks": ["1.10", "2.1", "2.2", "2.3", "2.4", "2.5", "2.6"] },
    { "id": 3, "tasks": ["3.1", "3.2", "3.3", "3.4"] },
    { "id": 4, "tasks": ["3.5", "4.1", "4.2", "4.3"] },
    { "id": 5, "tasks": ["4.4", "4.5", "4.6", "4.7"] },
    { "id": 6, "tasks": ["4.8", "5.1", "5.2", "5.3"] },
    { "id": 7, "tasks": ["5.4", "5.5", "6.1", "6.2"] },
    { "id": 8, "tasks": ["6.3", "6.4", "7.1", "7.2", "7.3"] },
    { "id": 9, "tasks": ["7.4", "7.5", "7.6", "8.1", "8.2"] },
    { "id": 10, "tasks": ["8.3", "8.4", "8.5", "8.6", "9.1"] },
    { "id": 11, "tasks": ["9.2", "9.3", "9.4", "10.1", "10.2"] },
    { "id": 12, "tasks": ["10.3", "10.4", "10.5", "11.1", "11.2"] },
    { "id": 13, "tasks": ["11.3", "11.4", "11.5", "12.1", "12.2"] },
    { "id": 14, "tasks": ["12.3", "12.4", "12.5", "13.1", "13.2"] },
    { "id": 15, "tasks": ["13.3", "13.4", "13.5", "13.6", "14.1"] },
    { "id": 16, "tasks": ["14.2", "14.3", "14.4", "14.5", "14.6"] },
    { "id": 17, "tasks": ["14.7", "14.8", "14.9", "14.10"] },
    { "id": 18, "tasks": ["14.11", "15.1", "15.2"] },
    { "id": 19, "tasks": ["15.3", "15.4", "15.5"] }
  ]
}
```
