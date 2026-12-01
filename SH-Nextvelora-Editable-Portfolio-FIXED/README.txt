SH NEXTVELORA — HARAM YAZDAN PORTFOLIO
========================================

THEME FIX
- The theme toggle exists only on index.html (Home).
- Home saves the selected theme to localStorage under sh-nextvelora-theme and awt-theme.
- Every page reads the same value before styles load and applies it to the whole page.
- The saved theme is restored when navigating between pages on the same website origin.

PAGES
- index.html — Home
- about.html — About
- skills.html — Skills
- projects.html — animated project cards with View Project preview
- certificates.html — certificate cards with View Certificate preview buttons
- education.html — education and experience
- cv.html — editable web CV and downloadable PDF
- company.html — SH Nextvelora company profile
- contact.html — Contact

EDIT IN VS CODE
- js/data.js: edit skills, projects, certificate cards, education and experience.
- Certificate images are deliberately blank. Add original image files in assets/certificates/ and set each certificate object's image field to e.g. assets/certificates/my-certificate.jpg.
- Project/skill images can be placed in assets/images/ and referenced in js/data.js.
- css/style.css controls layout, responsive behavior, theme colors, card animations and preview modal.
- js/main.js controls navigation, theme synchronization, card rendering and previews.
- cv.html contains editable CV text. assets/Haram_Yazdan_CV.pdf is the downloadable PDF.
- The Blogs section/page has been removed as requested.

PUBLISH
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Preview index.html with Live Server.
4. Upload the folder contents to the repository root for GitHub Pages or deploy on Netlify.
