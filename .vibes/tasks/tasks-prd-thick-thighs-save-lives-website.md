# Tasks: Thick Thighs Save Lives Website

## Relevant Files

- `package.json` - Project dependencies and scripts for pnpm
- `.eleventy.js` - 11ty configuration file
- `src/index.md` - Main content file with Government PSA-style manifesto
- `src/_includes/layout.njk` - Base Nunjucks layout template
- `src/css/style.css` - Main stylesheet with Brutalist/Y2K styling
- `src/images/` - Directory for retro CG image assets
- `src/images/README.md` - Documentation for generating AI images with prompts
- `.github/workflows/deploy.yml` - GitHub Actions workflow for automated deployment
- `CNAME` - Custom domain configuration for GitHub Pages
- `README.md` - Project documentation with setup and deployment instructions
- `.gitignore` - Git ignore file for node_modules and build artifacts

### Notes

- This is a static site project using 11ty (Eleventy) as the static site generator
- The project uses pnpm as the package manager
- No test suite needed for this simple static site (per PRD scope)
- Images will need to be generated using AI tools (outside of code implementation)

## Tasks

- [x] 1.0 Project Setup & Configuration
  - [x] 1.1 Initialize pnpm project with `package.json`
  - [x] 1.2 Install 11ty as dev dependency (`@11ty/eleventy`)
  - [x] 1.3 Create basic directory structure (`src/`, `src/_includes/`, `src/css/`, `src/images/`)
  - [x] 1.4 Create `.gitignore` file (ignore `node_modules/`, `_site/`, `.DS_Store`)
  - [x] 1.5 Initialize git repository

- [x] 2.0 11ty Static Site Generator Configuration
  - [x] 2.1 Create `.eleventy.js` config file with input/output directories
  - [x] 2.2 Configure passthrough copy for CSS and images
  - [x] 2.3 Set up Nunjucks as template engine
  - [x] 2.4 Create base layout template at `src/_includes/layout.njk` with HTML structure
  - [x] 2.5 Add build and serve scripts to `package.json`

- [x] 3.0 Content Creation (Government PSA Style)
  - [x] 3.1 Create `src/index.md` with frontmatter and layout reference
  - [x] 3.2 Write hero/header section ("A Public Service Announcement" / "National Thick Thigh Safety Initiative")
  - [x] 3.3 Write Government PSA-style manifesto content (3-5 paragraphs about "public safety importance")
  - [x] 3.4 Write 3-4 fake safety guidelines/official recommendations
  - [x] 3.5 Add "Learn More" CTA buttons linking to https://www.youtube.com/watch?v=X53ZSxkQ3Ho
  - [x] 3.6 Write footer with government-style disclaimer ("Department of Thick Thigh Safety")

- [x] 4.0 Brutalist/Y2K CSS Styling
  - [x] 4.1 Create `src/css/style.css` with CSS reset and base styles
  - [x] 4.2 Define CSS custom properties for color palette (high-contrast: black/white, neon accents)
  - [x] 4.3 Implement bold typography using system font stack
  - [x] 4.4 Style hero/header section with asymmetric layout
  - [x] 4.5 Style manifesto section with chunky borders and Y2K elements
  - [x] 4.6 Style safety guidelines section with bold visual treatment
  - [x] 4.7 Style CTA buttons with Y2K aesthetic (gradients, beveled edges, shadows)
  - [x] 4.8 Style footer section
  - [x] 4.9 Add responsive media queries (mobile-first approach)
  - [x] 4.10 Add Y2K effects (metallic gradients, text shadows, border effects)

- [x] 5.0 Retro CG Image Assets
  - [x] 5.1 Generate hero image with retro CG aesthetic (early 2000s 3D render, low-poly) - 1920x1080
  - [x] 5.2 Generate 2-3 supporting images with same aesthetic - 1024x1024
  - [x] 5.3 Optimize images and create WebP versions with JPG fallbacks
  - [x] 5.4 Add images to `src/images/` directory
  - [x] 5.5 Reference images in HTML/CSS with appropriate alt text

- [ ] 6.0 GitHub Actions CI/CD Pipeline
  - [ ] 6.1 Create `.github/workflows/` directory
  - [ ] 6.2 Create `deploy.yml` workflow file
  - [ ] 6.3 Configure workflow to trigger on push to main branch
  - [ ] 6.4 Add pnpm setup and dependency installation step
  - [ ] 6.5 Add 11ty build step
  - [ ] 6.6 Add deployment step to GitHub Pages (gh-pages branch or GitHub Pages source)
  - [ ] 6.7 Create `CNAME` file with `thickthighsave.live` domain
  - [ ] 6.8 Test workflow by pushing to main branch

- [ ] 7.0 Documentation & Final Polish
  - [ ] 7.1 Create `README.md` with project overview and description
  - [ ] 7.2 Add setup instructions (pnpm install, local development)
  - [ ] 7.3 Add deployment instructions (GitHub Pages configuration)
  - [ ] 7.4 Add minimal meta tags to layout (title, description, viewport)
  - [ ] 7.5 Test site load time (should be under 2 seconds)
  - [ ] 7.6 Test responsive design on mobile/tablet/desktop
  - [ ] 7.7 Verify all "Learn More" links point to correct YouTube URL
  - [ ] 7.8 Final review of content for humor and tone accuracy

