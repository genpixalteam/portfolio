# ANTIGRAVITY EXECUTION BRIEF
## Premium Software Development Agency Portfolio — 3D Scrollytelling

> **How to use:** Give this entire file to Antigravity from the root of the website project. Treat it as the project brief and execution contract. The detailed website requirements begin in the **Master Website Specification** section below.

---

## A. Non-Negotiable Execution Workflow

Do not jump directly into coding. Work in the following order and keep the work grounded in the actual repository.

### Phase 0 — Inspect the Existing Project

1. Inspect the repository structure, package manager, framework, installed dependencies, scripts, routing, styling system, existing components, assets, and current implementation.
2. Identify what already exists and what can be reused. Do not replace working architecture or rewrite unrelated files.
3. Check the current application entry points and determine whether this is an existing website or a new project.
4. Identify available real project screenshots, logos, brand assets, fonts, copy, and contact details. Do not fabricate missing material.
5. Record important constraints, risks, existing technical debt, and anything that could affect the implementation.

**Do not assume the project uses Next.js, React, or any particular version until the repository has been inspected.** If this is an existing project, preserve its established conventions unless there is a clearly justified reason to change them.

### Phase 1 — Research and Select the Implementation Approach

Before implementation, research current official documentation and verify compatibility between the proposed libraries and the repository's framework and dependency versions.

Evaluate the following options rather than installing everything automatically:

| Area | Options to evaluate | Selection criteria |
|---|---|---|
| 3D rendering | Three.js, React Three Fiber | Existing framework compatibility, scene complexity, maintainability, rendering performance |
| 3D utilities | Drei | Whether its helpers materially simplify the required scenes |
| Scroll-driven animation | GSAP + ScrollTrigger | Timeline control, pinning, scrub behavior, synchronization with scene state |
| UI transitions | Framer Motion (Motion) | Interface transitions, navigation, reveal effects, accessible reduced-motion behavior |
| Custom 3D assets | Blender, Spline | Required visual fidelity, asset complexity, editability, loading cost, runtime control |
| Lightweight motion | CSS transforms and native browser APIs | Whether an effect can be achieved more efficiently without JavaScript or WebGL |

For each selected technology:

- Explain what it will be used for.
- Explain why it is preferable to the alternatives for this project.
- Verify current installation and integration guidance from official documentation.
- Check version compatibility and known integration constraints.
- Identify bundle-size, loading, rendering, and mobile-performance implications.
- Avoid duplicate animation systems controlling the same properties.
- Avoid adding dependencies that do not provide meaningful value.

**Expected outcome:** a concise technology decision record with the recommended stack, alternatives rejected, reasons, risks, and required packages. Do not use Spline or Blender merely because they are listed as options; use them only when they provide a clear benefit. Do not use a pre-rendered video or static image as a substitute for a requested interactive 3D scene.

### Phase 2 — Produce the Design and Technical Architecture Plan

Before changing application code, create a detailed implementation plan that includes:

1. **Creative direction**
   - Visual concept, art direction, color palette, typography, spacing, grid, image treatment, and interaction principles.
   - A coherent visual language that feels like a premium software engineering studio—not a generic AI-generated agency template.
2. **Information architecture**
   - Page and route map.
   - Navigation model.
   - Section hierarchy and content flow.
   - Conversion paths and calls to action.
3. **Component architecture**
   - Reusable layout, navigation, section, project, case-study, form, and animation components.
   - Separation of content/data from presentation.
   - Clear client/server component boundaries if using a framework that requires them.
4. **3D scene architecture**
   - Scene ownership and lifecycle.
   - Camera, lighting, materials, geometry, and asset strategy.
   - How browser, mobile, dashboard, and technical-layer objects are represented.
   - How scroll progress is mapped to camera movement and object transformations.
   - How scene state stays synchronized with section copy.
5. **Animation architecture**
   - Which library controls each animation.
   - ScrollTrigger timeline and pinning strategy.
   - Framer Motion responsibilities.
   - Cleanup/revert behavior when components unmount or routes change.
   - Reduced-motion and touch-device behavior.
6. **Asset strategy**
   - Actual project screenshots and their responsive variants.
   - Image formats, compression, texture sizes, lazy loading, and loading states.
   - Any Blender/Spline source assets and optimized runtime exports.
   - Explicit placeholders for assets or content that the owner has not supplied.
7. **Responsive strategy**
   - Desktop, tablet, and mobile layouts.
   - Simplified 3D scenes or CSS alternatives for constrained devices.
   - Touch interaction and mobile scroll behavior.
8. **Accessibility strategy**
   - Keyboard access, semantic structure, focus states, contrast, text alternatives, and `prefers-reduced-motion`.
   - A complete non-WebGL content experience.
9. **Performance and SEO strategy**
   - Core Web Vitals, bundle splitting, lazy loading, metadata, structured content, and image optimization.
   - Performance budgets and how they will be measured.
10. **Testing strategy**
    - Browser and viewport matrix.
    - Functional, responsive, accessibility, and performance checks.
    - A visual review process after every major section.

### Phase 3 — Present the Plan Before Implementation

Create a plan document in the repository (for example, `IMPLEMENTATION_PLAN.md`) containing:

- Repository findings.
- Requirements breakdown.
- Recommended technology stack and research references.
- Design direction and page/section structure.
- Component and file/folder architecture.
- 3D and animation implementation details.
- Asset requirements and missing inputs.
- Phased task breakdown with dependencies.
- Risks, mitigations, and acceptance criteria.
- Testing plan.

Present the plan and clearly identify any decisions or missing business assets that require owner input. Do not silently invent company details, project data, contact information, testimonials, or measurable results.

**Do not start implementation until the plan is complete and presented.** Once the plan is established, implement in the phased order below. If the environment supports an explicit planning/approval workflow, use it.

### Phase 4 — Implement Incrementally

Implement the website in controlled, reviewable phases:

1. Design tokens, typography, global layout, navigation, and responsive foundation.
2. Hero section and its real interactive 3D scene.
3. Main sticky 3D scrollytelling experience.
4. Services and process sections.
5. Real project showcase and reusable case-study templates.
6. Technology and industry sections.
7. About, trust, FAQ, contact form, and footer.
8. Remaining routes, metadata, legal pages, and production integrations.
9. Performance, accessibility, responsive refinements, and final QA.

Do not build every section as the same card grid. Each section should have a distinct layout that supports its content and the overall art direction.

### Phase 5 — Browser Verification After Every Major Phase

After each major implementation phase:

1. Run the relevant lint, type-check, and build commands available in the repository.
2. Start the application using the project's existing scripts.
3. Open and inspect the actual browser output—not just the source code or a static mockup.
4. Test the affected section at desktop, tablet, and mobile viewport sizes.
5. Verify scroll behavior, animation timing, scene alignment, text readability, navigation, and interactive controls.
6. Check browser console errors, failed network requests, WebGL errors, hydration warnings, and layout shifts.
7. Fix issues before moving to the next phase.
8. Record what was tested and any remaining known limitations.

Do not claim that browser testing passed unless the application was actually run and inspected. If browser automation or preview access is unavailable, state that limitation and provide the exact checks that remain outstanding.

### Phase 6 — Final Acceptance

The implementation is complete only when:

- The experience works as a cohesive website, not disconnected visual sections.
- 3D scenes are real, interactive runtime scenes with meaningful geometry, camera movement, and transformations.
- Scroll-driven storytelling works smoothly without hijacking normal scrolling.
- Actual project screenshots are used where supplied; missing content is clearly marked and never fabricated.
- Desktop, tablet, and mobile experiences are intentionally designed.
- Reduced-motion and WebGL fallback experiences preserve the content and functionality.
- All navigation, links, CTAs, and forms work or are explicitly identified as awaiting a real integration.
- SEO, accessibility, and performance checks have been completed to the extent supported by the project.
- The final report lists implemented features, important files changed, tests run, results, and outstanding owner inputs.

---

## B. 3D Implementation Principles

These principles apply to every 3D experience:

- Build purposeful 3D compositions from the actual subject matter: browser interfaces, mobile applications, dashboards, UI layers, and software architecture.
- Use actual website/application screenshots supplied in the repository or by the owner. Do not invent portfolio work and present it as real.
- Use proper perspective, camera framing, lighting, material response, depth, and shadows. Keep the visual treatment restrained and art-directed.
- Make scroll progress drive meaningful scene changes: camera movement, object position, rotation, scale, assembly, and transitions between story stages.
- Synchronize the 3D scene and accompanying text using one clearly defined progress/state model.
- Keep DOM text and controls accessible outside the canvas wherever practical.
- Avoid excessive particles, bloom, glow, post-processing, floating blobs, and decorative geometry without a communication purpose.
- Do not make the visitor wait through an unnecessarily long pinned sequence. Provide a clear exit into the next section.
- Ensure animation timelines and WebGL resources are cleaned up correctly.
- Never let the 3D canvas block navigation, form interaction, keyboard access, or normal page scrolling.

### Fallback behavior

- **Reduced motion:** remove or greatly simplify scroll-linked movement; show clear static compositions and preserve all explanatory content.
- **No WebGL / WebGL failure:** show a designed HTML/CSS or image-based presentation with the same information and working links.
- **Mobile / low-power devices:** reduce scene complexity, texture resolution, rendering frequency, and animation distance where needed. Use a deliberate CSS or static fallback if real-time 3D would harm usability.
- **Loading:** provide a polished loading state only when necessary; do not block the entire page waiting for a non-critical 3D asset.

---

## C. Definition of Done for Each Section

A section is not complete merely because it looks correct in one screenshot. It must satisfy all applicable checks:

- [ ] Its purpose and content are clear.
- [ ] Visual design matches the approved design system.
- [ ] Responsive layout works at desktop, tablet, and mobile sizes.
- [ ] Animations are smooth, intentional, and do not interfere with reading.
- [ ] 3D interactions are real and respond to scroll/input as specified.
- [ ] Reduced-motion behavior is implemented.
- [ ] WebGL fallback is present where the section depends on 3D.
- [ ] Keyboard and touch interactions work.
- [ ] No console errors, broken assets, or unintended layout shifts.
- [ ] Relevant lint/type-check/build checks pass.
- [ ] Actual browser output has been inspected and issues fixed.

---

# MASTER WEBSITE SPECIFICATION

The following specification defines the website's content, sections, visual expectations, and functional requirements. Preserve its intent and use it together with the execution workflow above.

---

# MASTER PROMPT: Premium Software Development Agency Portfolio Website with 3D Scrollytelling

## PROJECT OVERVIEW

Design and develop a premium, modern, visually impressive, fully responsive portfolio website for a team of freelance web developers and software engineers.

We provide end-to-end digital development services, including website development, custom software development, web application development, UI/UX design, e-commerce solutions, business automation, integrations, and ongoing technical support.

We want to establish ourselves as a professional, reliable, technically capable development team that businesses can confidently trust with their digital projects.

This is not a basic freelancer portfolio or a generic agency landing page.

We want a sophisticated, immersive, interactive website that communicates our technical expertise, showcases our real projects, demonstrates our development capabilities, and converts visitors into genuine business inquiries.

**The website must combine:**

- Premium agency-level visual design.
- Advanced 3D scrollytelling.
- Scroll-driven 3D product animations.
- Interactive project presentations.
- Strong portfolio and case study storytelling.
- Professional business positioning.
- Clear service explanations.
- Trust-building elements.
- Conversion-focused user experience.
- High performance and responsive implementation.

The final result should feel like a website developed by a high-end creative technology and software engineering studio.

---

# 1. CREATIVE DIRECTION & VISUAL IDENTITY

Create a sophisticated, premium visual identity.

The design should take inspiration from award-winning digital agencies, creative development studios, premium technology companies, and modern interactive portfolio websites.

### Desired visual characteristics

- Modern and minimal.
- Premium and sophisticated.
- Strong typography.
- Excellent visual hierarchy.
- Carefully controlled whitespace.
- Large, impactful headlines.
- Elegant transitions.
- High-quality project imagery.
- Immersive 3D compositions.
- Consistent visual language.
- Thoughtful micro-interactions.

### Color and typography

Use a carefully selected design system.

Suggested direction:

- Background: Premium off-white, white, or deep charcoal.
- Typography: Strong black or white contrast.
- Accent: One distinctive brand accent color.
- Fonts: Geist, Inter, Manrope, or similar modern sans-serif fonts.
- Use large editorial-style headings.
- Use subtle borders and structured layouts.
- Maintain consistent spacing and sizing.

The color palette should be intentional and consistent across all pages.

### Strict design restrictions

DO NOT create:

- Generic AI-generated website aesthetics.
- Typical AI startup landing pages.
- Excessive purple and blue gradients.
- Random glowing objects.
- Unnecessary glassmorphism.
- Generic floating blobs.
- Excessive rounded cards.
- Repetitive card layouts.
- Random decorative 3D objects.
- Generic stock images of people working on laptops.
- Unnecessary animations everywhere.
- Fake company achievements or client logos.

Do not use AI-related marketing buzzwords such as "revolutionizing the future with AI" unless genuinely relevant to a service we provide.

The website must communicate professional web and software development expertise, not an AI product or AI startup identity.

---

# 2. NAVIGATION & WEBSITE ARCHITECTURE

Create a professional navigation system.

Navigation:

- Brand Logo.
- Home.
- Services.
- Work.
- About.
- Process.
- Contact.
- Start a Project CTA.

Requirements:

- Sticky or intelligently positioned navigation.
- Smooth scrolling.
- Active section indication.
- Responsive mobile navigation.
- Refined hover interactions.
- Consistent navigation across pages.

### Website pages

Build a scalable multi-page website:

1. Home
2. Services
3. Individual Service Pages
4. Portfolio / Projects
5. Individual Project Case Studies
6. About Us
7. Our Process
8. Contact Us
9. Privacy Policy
10. Terms & Conditions

Each page must have a consistent design system and professional layout.

---

# 3. HERO SECTION — IMMERSIVE 3D INTRODUCTION

The hero section must immediately establish our identity and create a memorable first impression.

### Suggested headline

"Building Digital Experiences That Move Businesses Forward."

Alternative:

"We Design, Develop & Deliver Digital Solutions That Matter."

Supporting description:

"We help businesses turn ideas into powerful websites, custom software, and digital products through thoughtful design and reliable development."

Primary CTA: "Start a Project"

Secondary CTA: "Explore Our Work"

### 3D hero composition

Create a custom interactive 3D scene representing our digital development capabilities.

Possible visual elements:

- A floating desktop browser showing an actual website.
- A mobile device displaying an application.
- A software dashboard interface.
- Layered UI components.
- Abstract architectural structures.
- Carefully designed geometric elements.

### Animation behavior

- Objects should have realistic depth and perspective.
- Subtle mouse-responsive movement where appropriate.
- Smooth camera movement.
- Scroll-triggered rotation and repositioning.
- Floating interface components.
- Smooth transitions between visual states.
- Controlled lighting and shadows.
- Elements should respond to scroll progress.

The hero should transition naturally into the next section.

Do not allow the 3D scene to overpower the headline or CTAs.

---

# 4. MAIN 3D SCROLLYTELLING EXPERIENCE

This is one of the most important visual features of the website.

Create a full-screen, sticky, scroll-driven 3D storytelling sequence immediately after the hero.

Use a central 3D scene that transforms as visitors scroll.

The purpose is to visually explain what our development team does.

### Stage 01 — Discover & Design

Visual: A digital canvas appears. Wireframes, interface elements, and browser components gradually assemble into a polished website.

Text: "Great digital products begin with understanding the problem."

Description: "We focus on understanding business requirements and designing digital experiences around real user needs."

### Stage 02 — Engineer & Develop

Visual: The website interface transforms into layered technical structures.

Represent:

- Frontend.
- Backend.
- Database.
- APIs.
- Integrations.

Text: "Behind every great experience is reliable engineering."

Description: "We develop structured, scalable, and maintainable software solutions using the right technologies."

### Stage 03 — Build Digital Products

Visual: Multiple browser windows, dashboards, mobile interfaces, and application components emerge.

Text: "From websites to complex business applications."

Description: "We turn ideas and requirements into functional digital products that solve real business challenges."

### Stage 04 — Launch & Grow

Visual: All the separate components assemble into one complete digital ecosystem.

Text: "Built with purpose. Ready for what's next."

Description: "We deliver, deploy, and support solutions that help businesses move forward."

### Technical animation requirements

- Sticky scrolling section.
- Scroll progress controls animation timelines.
- 3D objects transition between stages.
- Camera position changes progressively.
- Objects move, rotate, scale, and assemble.
- Supporting text changes in sync with the scene.
- Smooth entry and exit transitions.
- No abrupt animation jumps.

The entire sequence must feel like one continuous visual story.

Do not make it unnecessarily long or force visitors to scroll excessively.

---

# 5. SERVICES SECTION — COMPLETE DEVELOPMENT CAPABILITIES

Clearly communicate our services in business-friendly language.

Organize the services into categories.

### A. Website Development

- Business Websites.
- Corporate Websites.
- Portfolio Websites.
- Landing Pages.
- E-commerce Websites.
- CMS-Based Websites.
- Custom Website Development.

### B. Web Application Development

- Custom Web Applications.
- SaaS Platforms.
- Admin Dashboards.
- Customer Portals.
- Business Management Systems.
- Booking and Reservation Systems.
- API Integrations.

### C. Custom Software Development

- Business Software.
- Internal Management Tools.
- Workflow Automation.
- Database-Driven Applications.
- Enterprise Software Solutions.
- Third-Party Integrations.

### D. UI/UX Design

- Website UI/UX Design.
- Web Application Design.
- Wireframing.
- Prototyping.
- Responsive Interface Design.
- User Experience Improvements.

### E. E-commerce Development

- Online Stores.
- Custom Shopping Experiences.
- Payment Gateway Integration.
- Product Management.
- Order Management.
- E-commerce Customization.

### F. Maintenance & Technical Support

- Website Maintenance.
- Application Maintenance.
- Bug Fixing.
- Performance Optimization.
- Security Updates.
- Feature Enhancements.
- Ongoing Technical Support.

Each service should have:

- Clear title.
- Short explanation.
- Business benefit.
- Relevant visual representation.
- Link to a dedicated service page.

Use a combination of editorial layouts, structured service groups, and refined interactive elements.

Avoid displaying every service as an identical card.

---

# 6. FEATURED PROJECTS — PREMIUM PORTFOLIO SHOWCASE

This is the most important trust-building section.

The portfolio should demonstrate the quality of our actual development work.

Do not use a basic grid of small thumbnails.

### Project presentation

Show projects using:

- Large visual previews.
- Desktop browser mockups.
- Mobile device mockups.
- Dashboard screenshots.
- Application interface screenshots.
- Carefully composed layouts.
- Subtle 3D perspective.
- Scroll-driven transitions.

### Each project must include

- Project name.
- Project category.
- Industry.
- Short description.
- Actual project screenshots.
- Technologies used.
- Main features.
- Our contribution.
- Challenges addressed.
- Solution delivered.
- Results, where measurable.
- Live website link, where available.

### Individual case study pages

Every project should have its own detailed case study.

Structure:

1. Project introduction.
2. Client/business background.
3. Project requirements.
4. Challenges.
5. Strategy and planning.
6. UI/UX approach.
7. Development implementation.
8. Main functionalities.
9. Technology stack.
10. Final screenshots.
11. Measurable results, if available.
12. Live project link.

Use professional storytelling rather than generic project descriptions.

### Important

Build the project architecture so new projects can easily be added later.

Use reusable project data structures.

Do not invent clients, project names, results, testimonials, or screenshots.

Use clearly marked placeholders until actual project information is added.

---

# 7. WHY CHOOSE OUR TEAM

Build a convincing section explaining why businesses should work with us.

Highlight genuine strengths such as:

- Direct communication with developers.
- Business-focused solutions.
- Custom development rather than one-size-fits-all templates.
- Quality-focused engineering.
- Responsive and performance-oriented websites.
- Maintainable code.
- Transparent development process.
- Reliable project communication.
- Post-launch assistance.
- Solutions designed around actual requirements.

Use strong typography and concise explanations.

Avoid exaggerated claims such as "the world's best development team."

---

# 8. DEVELOPMENT PROCESS — INTERACTIVE 3D TIMELINE

Present our development workflow in an elegant, interactive timeline.

Stages:

1. Discovery & Requirements

Understanding the business, target audience, objectives, and project requirements.

2. Planning & Architecture

Defining the project scope, structure, functionality, and technical direction.

3. UI/UX Design

Designing intuitive, responsive, and visually polished interfaces.

4. Development

Building the website or software using appropriate technologies.

5. Testing & Quality Assurance

Testing functionality, responsiveness, performance, and reliability.

6. Deployment & Launch

Deploying the final product and ensuring everything works correctly.

7. Maintenance & Support

Supporting ongoing improvements, maintenance, and technical updates.

### Visual treatment

Use a scroll-driven timeline with:

- Progress indicators.
- Animated connecting lines.
- Layered interface previews.
- Smooth stage transitions.
- Subtle depth.
- Active stage highlighting.

Keep the content readable and accessible.

---

# 9. TECHNOLOGY STACK

Create a dedicated section showing the technologies we actually work with.

Organize into:

- Frontend Development.
- Backend Development.
- Databases.
- Frameworks and Libraries.
- CMS and E-commerce.
- Cloud and Deployment.
- Design and Development Tools.

Use authentic technology logos and consistent visual presentation.

Optional: Build a subtle interactive visualization showing how frontend, backend, databases, and APIs connect.

Do not add technologies that we do not actually use.

---

# 10. INDUSTRIES WE SERVE

Showcase the industries and business types we can support.

Examples:

- Startups.
- E-commerce.
- Healthcare.
- Education.
- Real Estate.
- Finance.
- Professional Services.
- Manufacturing.
- SaaS and Technology.

Use short explanations and relevant visuals.

Do not claim specialized industry experience without actual supporting projects.

---

# 11. TESTIMONIALS & SOCIAL PROOF

Create a professional testimonial section.

Each testimonial should include:

- Client feedback.
- Client name.
- Company name.
- Designation.
- Related project.

Use genuine feedback only.

If testimonials are not available, build the layout ready for future content without displaying fake reviews.

Additional trust elements may include genuine:

- Client logos.
- Project statistics.
- Certifications.
- Awards.
- Partner relationships.

Only show verified information.

---

# 12. ABOUT US

Create a compelling About section explaining:

- Who we are.
- What we do.
- Our development philosophy.
- How we approach projects.
- Our focus on quality.
- Our commitment to clients.
- Our technical capabilities.

Present the team as a collaborative development partner.

Use actual team photographs if available, or a clean typographic and visual composition.

Do not use fabricated team photographs or employee profiles.

Suggested headline:

"Good Technology Starts With Understanding What Matters."

---

# 13. CONTACT & LEAD GENERATION

This section must convert interested visitors into genuine business leads.

Suggested heading:

"Have a Project in Mind? Let's Build It."

Supporting text:

"Tell us about your business, your requirements, and what you're looking to build. Let's explore how we can turn your idea into a working digital solution."

### Project inquiry form

Fields:

- Full Name.
- Work Email.
- Company / Business Name.
- Service Required.
- Project Budget (optional).
- Expected Timeline.
- Project Description.

CTA: "Send Project Inquiry"

Also include:

- Business email.
- Contact number.
- WhatsApp link, if available.
- LinkedIn.
- Other professional profiles.

### Form functionality

- Proper field validation.
- Clear error messages.
- Submission loading state.
- Success confirmation.
- Backend integration readiness.
- Spam protection.
- Accessible labels.

Do not make the form appear functional if no submission backend is connected.

---

# 14. FAQ SECTION

Include useful client-focused questions:

- What services do you provide?
- What types of projects do you accept?
- Do you work with startups?
- Can you develop custom web applications?
- Can you redesign an existing website?
- What technologies do you work with?
- How do you estimate project costs?
- How long does development take?
- Do you provide maintenance?
- How can we start a project?

Provide clear, straightforward answers.

---

# 15. FOOTER

Build a premium footer containing:

- Logo and brand description.
- Main navigation.
- Services links.
- Portfolio links.
- Contact information.
- Social links.
- Privacy Policy.
- Terms & Conditions.
- Copyright.

Include a final CTA inviting visitors to discuss their projects.

---

# 16. ADVANCED 3D AND ANIMATION TECHNOLOGY

Use modern technologies to implement the immersive experience.

Preferred stack:

- Next.js for application architecture.
- React for UI components.
- Three.js for 3D rendering.
- React Three Fiber for React-based 3D scenes.
- Drei for 3D utilities.
- GSAP ScrollTrigger for scroll-driven animation timelines.
- Framer Motion for UI transitions.
- CSS transforms for lightweight parallax effects.

Use technologies selectively. Avoid unnecessary dependencies.

### Core 3D requirements

- Real-time 3D rendering.
- Scroll-position-based animation.
- Camera movement.
- Object transformations.
- Perspective and depth.
- Smooth transitions.
- Responsive 3D scenes.
- Optimized rendering.
- Reusable animation components.

### Performance requirements

- Optimize 3D geometry and textures.
- Use compressed assets.
- Lazy-load heavy assets.
- Avoid unnecessary render loops.
- Dispose of unused 3D resources.
- Limit excessive post-processing.
- Reduce GPU load on mobile.
- Prevent layout shifts.
- Use static fallbacks when WebGL is unavailable.

### Responsive behavior

Desktop:

- Full 3D experiences.
- Detailed camera movements.
- Rich scroll-driven transitions.

Tablet:

- Simplified 3D scenes.
- Optimized rendering.
- Reduced animation complexity.

Mobile:

- Lightweight 3D compositions.
- Touch-friendly navigation.
- Reduced particle and rendering complexity.
- Alternative CSS-based animations where necessary.
- Preserve the complete content and storytelling experience.

### Accessibility

- Respect prefers-reduced-motion.
- Provide accessible text alternatives.
- Keep content readable over 3D scenes.
- Maintain keyboard navigation.
- Avoid scroll hijacking.
- Ensure the website works without WebGL.

---

# 17. SEO, PERFORMANCE & PRODUCTION QUALITY

The website must be built for real-world deployment.

Requirements:

- SEO-friendly page structure.
- Proper metadata.
- Open Graph images.
- Semantic HTML.
- Optimized images.
- Responsive layouts.
- Accessible forms.
- Clean URLs.
- Sitemap.
- Robots.txt.
- Analytics integration readiness.
- Fast initial loading.
- Optimized JavaScript bundles.
- Error handling.
- Reusable components.
- Maintainable architecture.
- Clean code organization.

Aim for excellent Core Web Vitals and strong Lighthouse performance.

Do not sacrifice performance for animation quality.

---

# 18. CONTENT AND DATA MANAGEMENT

Build the website so that all important business information can be updated easily.

Create reusable and editable data structures for:

- Company information.
- Services.
- Projects.
- Case studies.
- Technology stack.
- Testimonials.
- FAQs.
- Contact details.
- Social links.

Keep content separate from presentation wherever appropriate.

If no CMS is available, use structured local data and reusable components.

Prepare the architecture for future CMS integration if needed.

---

# 19. FINAL DESIGN AND EXECUTION INSTRUCTIONS

The final website must combine three essential qualities:

**1. Visual Excellence**

A premium, sophisticated website with immersive 3D scrollytelling and carefully executed scroll-driven interactions.

**2. Business Credibility**

Genuine projects, detailed case studies, clear services, professional communication, and trustworthy presentation.

**3. Lead Generation**

Clear messaging, effective CTAs, an excellent inquiry experience, and a website structure that encourages potential clients to get in touch.

### Execution priorities

Priority 1: Establish a distinctive professional visual identity.

Priority 2: Build the 3D hero and main scroll-driven storytelling experience.

Priority 3: Create a premium, detailed project portfolio.

Priority 4: Present services and technical capabilities clearly.

Priority 5: Implement trust-building and conversion-focused sections.

Priority 6: Optimize responsive behavior, accessibility, and performance.

### Critical instructions

- Do not generate a generic agency template.
- Do not make every section look like a card grid.
- Do not add 3D elements without a clear purpose.
- Do not create fake projects or testimonials.
- Do not invent company metrics.
- Do not use generic AI marketing copy.
- Do not use unnecessary visual effects.
- Do not compromise mobile usability.
- Do not use placeholder links that appear functional.
- Do not leave important buttons or forms non-functional without clearly identifying the required integration.

Build the website as a complete, cohesive, production-ready experience rather than a collection of disconnected sections.

First establish the design system and website architecture, then implement the main 3D experiences, followed by the remaining pages and functionality.

Before considering the project complete, test the full experience across desktop, tablet, and mobile.

**FINAL GOAL: Create a memorable, premium, interactive software development agency portfolio that demonstrates what we can build, establishes trust in our capabilities, and makes potential clients want to work with us.**