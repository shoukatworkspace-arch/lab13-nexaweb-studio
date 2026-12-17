# NexaWeb Studio — Professional Service Website

A responsive, single-page professional service business website created for **CSP-111: Introduction to Information & Communication Technology, Lab 13 (Fall 2026)**.

> Academic demonstration project. NexaWeb Studio is a fictional brand; the contact form is front-end only and does not send messages.

## Project overview

NexaWeb Studio presents digital planning, web experience and digital support services for small businesses and growing teams. The page demonstrates a structured layout, responsive styling, simple DOM manipulation and client-side form validation.

## Technologies used

- **HTML5:** semantic page structure, navigation, sections and accessible form labels.
- **CSS3:** external stylesheet, responsive layouts, visual styling and media queries.
- **Internal CSS:** announcement-strip styling in the `<style>` element in `index.html`.
- **Inline CSS:** one chart bar uses a `style` attribute to demonstrate inline styling.
- **JavaScript:** mobile navigation, dynamic footer year and contact-form validation.
- **AI prompt engineering:** documented in `prompts.txt`.

## File structure

```text
Lab13_Professional_Service_Website/
├── index.html
├── styles.css
├── script.js
├── prompts.txt
├── README.md
└── assets/
    ├── images/
    └── fonts/
```

The `assets/images` and `assets/fonts` directories are included for future project assets. The current design uses CSS illustrations and a Google Fonts import.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. For a local development server, open the folder in VS Code and use the Live Server extension.

No build tools or package installation are required.

## GitHub repository and deployment

1. Create a **public** repository on GitHub, for example `lab13-nexaweb-studio`.
2. Upload all files and folders from this project. Keep `index.html` in the repository root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish the website.

Your live website URL will follow this pattern:

`https://YOUR-GITHUB-USERNAME.github.io/lab13-nexaweb-studio/`

Replace the username and repository name with your actual GitHub details. Add the final live URL to this README after deployment.

## Features checklist

- [x] Semantic HTML5 document structure
- [x] Header and navigation menu
- [x] Multiple content sections
- [x] Contact form with client-side validation
- [x] Footer section
- [x] External CSS stylesheet
- [x] Internal CSS demonstration
- [x] Inline CSS demonstration
- [x] DOM manipulation and event handling
- [x] Responsive mobile navigation
- [x] AI prompts documented in `prompts.txt`
- [ ] Public GitHub repository created
- [ ] GitHub Pages deployment activated
- [ ] Final repository and live-demo links added

## Important notes

- The email address `hello@nexaweb.example` is a sample address using the reserved `.example` domain.
- The contact form validates input in the browser only. It does not store or transmit form submissions.
- Add your GitHub username and actual deployment URL after publishing.
