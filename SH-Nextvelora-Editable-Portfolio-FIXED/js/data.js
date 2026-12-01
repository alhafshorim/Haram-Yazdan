/* CENTRAL EDITABLE CONTENT — edit this file in VS Code.
   Add your own card images by placing files in assets/images/ and setting image:"assets/images/your-file.webp".
   Certificates intentionally have EMPTY image fields so you can add your own certificate images.
*/
const portfolioData = {
  skills: [
    { icon: "5", title: "HTML5", description: "Semantic page structure and accessible web content.", image: "assets/images/01_HTML5.png" },
    { icon: "3", title: "CSS3", description: "Responsive layouts, styling, transitions and visual effects.", image: "assets/images/02_CSS3.png" },
    { icon: "JS", title: "JavaScript", description: "Interactive user interfaces and browser-side functionality.", image: "assets/images/03_JavaScript.png" },
    { icon: "Py", title: "Python", description: "Programming fundamentals, scripting and problem-solving.", image: "assets/images/04_Python.png" },
    { icon: "✧", title: "UI/UX Design", description: "Designing clear, attractive and user-friendly interfaces.", image: "assets/images/05_UI_UX_Design.png" },
    { icon: "⌘", title: "Front-End Development", description: "Building modern, responsive websites with HTML, CSS and JavaScript.", image: "assets/images/06_Front_End_Development.png" },
    { icon: "◉", title: "Git & GitHub", description: "Source control and managing project code.", image: "assets/images/07_Git_GitHub.png" },
    { icon: "✎", title: "Canva", description: "Creating digital graphics and social-media content.", image: "assets/images/08_Canva.png" },
    { icon: "▤", title: "Microsoft Office", description: "Document preparation and presentation design with Word and PowerPoint.", image: "assets/images/09_Microsoft_Office.png" },
    { icon: "◇", title: "Graphic Design", description: "Visual communication, creative layouts and digital media.", image: "assets/images/10_Graphic_Design.png" },
    { icon: "▶", title: "Video Editing", description: "Editing video content and preparing digital media.", image: "assets/images/11_Video_Editing.png" },
    { icon: "✍", title: "Content Writing", description: "Writing content for events, seminars, reports and communication.", image: "assets/images/12_Content_Writing.png" }
  ],
  projects: [
    { icon: "🎮", title: "Gaming Landing Page", description: "A modern gaming landing page with neon effects, glowing buttons, animations and a responsive layout.", tags: ["HTML", "CSS", "JavaScript"], image: "assets/images/project1.png" },
    { icon: "🧮", title: "Calculator", description: "A responsive calculator built using HTML, CSS and JavaScript with a clean interface and smooth mathematical operations.", tags: ["HTML", "CSS", "JavaScript"], image: "assets/images/project2.png" },
    { icon: "💳", title: "Premium ATM Card", description: "A premium ATM card UI design featuring glassmorphism, elegant gradients and smooth hover animations.", tags: ["HTML", "CSS"], image: "assets/images/project3.png" },
    { icon: "🌦", title: "Weather Application", description: "A weather application concept using JavaScript and API integration.", tags: ["JavaScript", "API"], image: "assets/images/01-weather-application.png" },
    { icon: "❓", title: "Quiz Application", description: "An interactive quiz application with score calculation.", tags: ["HTML", "CSS", "JavaScript"], image: "assets/images/project4.png" },
    { icon: "💬", title: "Mini Chat Application", description: "A simple chat application concept.", tags: ["Python", "Sockets"], image: "assets/images/02-mini-chat-application.png" },
    { icon: "🪐", title: "Interactive Solar System", description: "An interactive solar-system website concept.", tags: ["HTML", "CSS", "JavaScript"], image: "assets/images/03-attractive-solar-system.png" },
    { icon: "🕹", title: "Space Shooter Game", description: "A basic arcade game using Python programming concepts.", tags: ["Python", "Game"], image: "assets/images/04-space-shooter-game.png" },
    
    { icon: "▦", title: "Responsive Landing Pages", description: "Modern, responsive landing-page layouts built with HTML and CSS.", tags: ["HTML", "CSS"], image: "assets/images/06-responsive-landing-page.png" },
    
  ],
  certificates: [
    { title: "Certificate of Commendation", description: "Step into App Development: A Beginner’s Guide — Computing Students Society, 7 April 2026.", image: "assets/images/image.png" },
    { title: "Certificate of Appreciation — Skill-Up 360", description: "Participation certificate for the Skill-Up 360 event.", image: "assets/images/certificate2.jpg" },
    { title: "Certificate of Participation — AI for Everyone", description: "Webinar about AI for everyone and understanding the basics.", image: "assets/images/certificate3.jpg" },
    { title: "CodeAlpha Certificate of Completion", description: "Digital Marketing & Branding Virtual Internship Program. The supplied certificate lists 1–30 January 2026 and issue date 2 February 2026.", image: "assets/images/certificate4.jpg" }
  ],
  education: [
    { period: "2024 — Present", level: "Bachelor's Degree", title: "Bachelor of Science in Computer Science", institution: "University of Engineering & Technology (UET) Peshawar — Jalozai Campus", description: "Currently studying Computer Science, with interests in Python programming, UI/UX design, web development and graphic designing." },
    { period: "Intermediate", level: "F.Sc. Pre-Engineering", title: "F.Sc. (Pre-Engineering)", institution: "Board of Intermediate & Secondary Education", description: "Completed intermediate education with a focus on Mathematics, Physics and Computer Science." },
    { period: "Matriculation", level: "Science Group", title: "Matriculation — Science Group", institution: "Board of Secondary Education", description: "Completed secondary education in the Science Group." }
  ],
  experience: [
    { date: "Current", title: "Chief Executive Officer (CEO)", organization: "SH Nextvelora", description: "CEO role as supplied. Add verified company responsibilities, services and achievements here when ready." },
    { date: "2025 — Present", title: "Content Writer", organization: "Al-Jazari Forum for Islam", description: "Prepared content for events, seminars and reports; supported social media content, newsletters, event documentation and communications." }
  ]
};