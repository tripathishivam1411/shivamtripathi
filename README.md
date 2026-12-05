# Shivam Tripathi — Developer Portfolio

Personal developer portfolio built with **React**, **Vite**, and **Framer Motion**, featuring a responsive layout, dark/light theme toggle, live GitHub activity stats, and a dedicated Training & Certifications gallery.

## Features

- **Dark & Light Mode:** Persistent theme switching saved in `localStorage`.
- **Hero & Resume:** Profile avatar, quick links, and direct PDF resume download.
- **Projects Showcase:** Featured projects with tech stack tags, key highlights, GitHub repo links, and live demo buttons.
- **Education, Experience & Certifications:** Structured timeline for academics and internships, plus a visual certificate gallery with full-size preview.
- **Live GitHub Activity:** Fetches public repository count, followers, top languages, and recently updated repositories via the GitHub API.
- **Direct Contact:** One-click links for Gmail, WhatsApp, LinkedIn, and GitHub.

## Tech Stack

- **Frontend:** React 18, Vite
- **Animations & Icons:** Framer Motion, Lucide React[cite: 4]
- **Styling:** Custom CSS with CSS variables for theming[cite: 4]
- **Deployment:** Vercel[cite: 4]

## Project Structure

```text
├── public/
│   ├── certificates/      # Certificate images (.jpg / .png)
│   ├── me.jpeg            # Profile photo
│   └── resume.pdf         # Downloadable resume
├── src/
│   ├── components/        # Nav, Section wrapper
│   ├── data/              # profile.js & projects.js (content config)
│   ├── hooks/             # useGithub, useTheme
│   ├── sections/          # Hero, About, Skills, Experience, Projects, Education, Certifications, Profiles, GithubActivity, Contact
│   ├── styles/            # index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js"# shivamtripathi" 
"# shivamtripathi" 
"# shivamtripathi" 
"# shivamtripathi" 
