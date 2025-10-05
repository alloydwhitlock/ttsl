# PRD: Thick Thighs Save Lives One-Pager Website

## Introduction/Overview

This project will create a single-page website hosted at `thickthighsave.live` that celebrates thick thighs through a tongue-in-cheek manifesto and mission statement. The site will feature a brutalist/Y2K aesthetic and be hosted on GitHub Pages with automated deployment via GitHub Actions. The implementation should reflect staff engineer-level code quality: clean, maintainable, and appropriately scoped without over-engineering.

**Problem Statement:** The world needs a hilarious, shareable one-pager that celebrates thick thighs with the gravitas of a corporate mission statement.

**Goal:** Create a visually striking, static one-page website that makes people laugh and share it with their friends.

## Goals

1. Build a single-page static website with brutalist/Y2K aesthetic
2. Deploy automatically to GitHub Pages via GitHub Actions
3. Create engaging, humorous content in a manifesto/mission statement format
4. Implement with clean, maintainable code using a simple static site generator
5. Ensure the site is fully responsive and loads quickly
6. Make the site easily shareable (despite minimal SEO)

## User Stories

1. **As a visitor**, I want to land on a visually striking page so that I'm immediately intrigued by the aesthetic.

2. **As a visitor**, I want to read a hilariously serious manifesto about thick thighs so that I can laugh and appreciate the satire.

3. **As a visitor**, I want the page to load instantly so that I don't lose interest before seeing the content.

4. **As a visitor**, I want to find "Learn more" links that lead to additional jokes so that the humor keeps escalating.

5. **As the site owner**, I want to push changes to the main branch and have them automatically deploy so that updates are seamless.

6. **As a mobile user**, I want the site to look good on my phone so that I can share it with friends on the go.

## Functional Requirements

### Content Requirements

1. The site must display a tongue-in-cheek manifesto/mission statement about thick thighs as the primary content.
2. The site must include "Learn more" call-to-action elements that link to https://www.youtube.com/watch?v=X53ZSxkQ3Ho.
3. The content must be written in a Government PSA tone with satirical seriousness (think public health campaign or civil defense announcement).
4. The site must include placeholder images (to be generated via AI) that complement the humorous content.

### Design Requirements

5. The site must implement a brutalist/Y2K throwback aesthetic with:
   - Bold, stark typography
   - High contrast colors
   - Raw, unpolished visual elements
   - Y2K-era design callbacks (chunky borders, bold colors, unconventional layouts)

6. The site must be fully responsive and work on mobile, tablet, and desktop screens.
7. The site must maintain readability despite the bold aesthetic choices.

### Technical Requirements

8. The site must be built using a simple static site generator (11ty or Hugo recommended).
9. The site must be purely static HTML/CSS with no JavaScript frameworks or dependencies beyond the static site generator.
10. The site must include a GitHub Actions workflow that automatically builds and deploys to GitHub Pages on push to main branch.
11. The codebase must follow staff engineer best practices:
    - Clean, readable code with appropriate comments
    - Sensible file organization
    - No unnecessary abstractions or over-engineering
    - Proper use of semantic HTML
    - CSS organized logically (utilities, components, layout)

12. The site must load in under 2 seconds on a standard broadband connection.
13. The site must be served over HTTPS via GitHub Pages.
14. The repository must include a README with setup and deployment instructions.

### Non-Technical Requirements

15. The site must have minimal meta tags (title and description only - no extensive SEO work).
16. The site must not include analytics, tracking, or cookies.
17. The site must not include any forms or data collection.

## Non-Goals (Out of Scope)

1. **Multi-page navigation** - This is explicitly a one-pager; the "Learn more" links direct to an external YouTube video.
2. **Backend or API integration** - No server-side functionality required.
3. **User accounts or authentication** - No login/signup functionality.
4. **Complex animations or JavaScript interactions** - Keep it static and simple.
5. **CMS or content management** - Content should be edited directly in HTML/Markdown files.
6. **Advanced SEO optimization** - No sitemap, structured data, or extensive meta tag work.
7. **Multiple language support** - English only.
8. **Accessibility beyond basic semantic HTML** - While we should use semantic HTML, extensive ARIA labels and WCAG compliance testing is out of scope for a joke site.
9. **Cross-browser testing** - Modern browsers only (last 2 versions of Chrome, Firefox, Safari, Edge).

## Design Considerations

### Visual Style
- **Typography**: Large, bold, sans-serif fonts (consider system fonts for performance)
- **Color Palette**: High-contrast combinations (black/white, neon accents, primary colors)
- **Layout**: Asymmetric, bold sections with chunky borders and unconventional spacing
- **Y2K Elements**: Gradients, beveled edges, bold shadows, metallic effects

### Content Structure
The one-pager should flow through these sections (all on same page):
1. **Hero/Header**: Bold statement and site title (Government PSA style - "A Public Service Announcement" or "National Thick Thigh Safety Initiative")
2. **Manifesto**: The main Government PSA-style message (3-5 paragraphs) with serious tone addressing the "importance" of thick thighs for public safety
3. **Pillars/Values**: 3-4 fake "safety guidelines" or "official recommendations" (e.g., "Official Guidelines," "Safety Protocols," "Recommended Standards")
4. **Call to Action**: "Learn more" buttons/links directing to https://www.youtube.com/watch?v=X53ZSxkQ3Ho
5. **Footer**: Minimal disclaimer in government-style language (e.g., "Sponsored by the Department of Thick Thigh Safety")

### Image Placeholders
- **Style**: Retro CG (computer graphics) aesthetic - think early 2000s 3D renders, low-poly, chunky graphics
- Hero image (full-width background or prominent placement)
- 2-3 supporting images throughout the manifesto
- Suggested dimensions that work with AI image generation: 1024x1024, 16:9 ratios (1920x1080)

## Technical Considerations

### Static Site Generator Choice
- **Selected**: 11ty (Eleventy)
  - Minimal configuration
  - Multiple template languages supported
  - Fast builds
  - Easy to understand for future maintenance

### GitHub Pages Deployment
- Use GitHub Actions workflow (`.github/workflows/deploy.yml`)
- Build on push to main branch
- Deploy to `gh-pages` branch or use GitHub Pages source directory
- Custom domain (`thickthighsave.live`) configured via CNAME file

### File Structure
```
├── .github/
│   └── workflows/
│       └── deploy.yml
├── src/
│   ├── _includes/
│   │   └── layout.njk
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── (placeholder images)
│   └── index.md
├── .eleventy.js (or config.toml for Hugo)
├── package.json
├── README.md
└── CNAME
```

### Performance
- Inline critical CSS
- Optimize/compress images
- Use modern image formats (WebP with JPG fallback)
- Minimal external dependencies

## Success Metrics

1. **Load Time**: Page fully loads in under 2 seconds
2. **Deployment Success**: GitHub Actions successfully builds and deploys on every push to main
3. **Shareability**: Site is easily shareable (URL works, preview looks good when shared)
4. **Humor Effectiveness**: Subjective, but the site should make people laugh (validated through personal review and sharing with friends)
5. **Code Quality**: Code review shows clean, maintainable code with no unnecessary complexity

## Implementation Decisions

All clarifications have been resolved:

1. **Static Site Generator**: 11ty (Eleventy) selected for simplicity and ease of use
2. **Image Style**: Retro CG (computer graphics) - early 2000s 3D renders, low-poly aesthetic
3. **Domain Setup**: Domain is owned and DNS will be configured separately (out of scope for implementation)
4. **External Links**: "Learn more" buttons link to https://www.youtube.com/watch?v=X53ZSxkQ3Ho
5. **Content Tone**: Government PSA style (public health campaign/civil defense announcement parody)

