# EXAM BUDDY — 3D DU PYQ Platform

> **Your buddy who helps you excel in exams.**
> Designed & Developed by **Piyush Sangwan** — An independent student-led initiative for Delhi University students.

---

## Tech Stack

- **React 18 + Vite 6**
- **Three.js + React Three Fiber + Drei** (interactive 3D hero sculpture with graceful WebGL fallback)
- **GSAP + ScrollTrigger** (scroll-driven storytelling reveals)
- **Framer Motion** (UI transitions, loader, subject drawer, PDF viewer modal)
- **Lenis** (smooth scrolling, respects `prefers-reduced-motion`)
- **Pure static assets** — 100% deployable on GitHub Pages with no backend, database, or API keys.

---

## Folder Structure

```text
exam-buddy/
├── .github/workflows/deploy.yml   # Automatic GitHub Pages deployment
├── public/
│   ├── favicon.svg                # Custom Exam Buddy favicon
│   ├── logo.svg                   # Custom Exam Buddy SVG wordmark
│   ├── founder.jpg                # (Optional) Add your portrait here
│   └── pyqs/
│       └── semester-1/
│           ├── organic-chemistry/
│           ├── inorganic-chemistry/
│           ├── physical-chemistry/
│           ├── ge-english/
│           ├── ge-mathematics/
│           ├── vac-science-and-society/
│           ├── hindi-a/
│           ├── hindi-b/
│           └── hindi-c/
├── src/
│   ├── data/pyqConfig.js          # Single central config for all semesters, subjects & PDFs
│   ├── components/                # Modular UI & 3D scene components
│   ├── styles/global.css          # Design system & editorial styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## How to Add Chapter-Wise PDFs

No UI code changes are needed to add PDFs:

1. Drop your real PDF file into the matching folder inside `public/pyqs/`.
   For example:
   ```text
   public/pyqs/semester-1/organic-chemistry/chapter-1.pdf
   ```
2. Open `src/data/pyqConfig.js` and add the chapter entry inside that subject's `chapters` array:
   ```js
   chapters: [
     {
       id: 'chapter-1',
       number: '01',
       name: 'Basics of Organic Chemistry',
       years: '2019–2024',
       pdf: 'pyqs/semester-1/organic-chemistry/chapter-1.pdf',
     },
   ],
   ```
3. Commit and push to GitHub. GitHub Actions automatically rebuilds and publishes the updated site!

> **Honest Link Policy:** If a chapter does not have a `pdf` path configured, no **View PDF** or **Download** button is shown.

---

## How to Add Your Founder Photograph

Place your portrait image at:
```text
public/founder.jpg
```
The Founder section automatically loads `public/founder.jpg`. If the file is not present, it gracefully renders a clean architectural `PS` monogram with zero broken image icons.

---

## How to Unlock Semesters 2–6

Open `src/data/pyqConfig.js`, find the semester you want to activate (e.g., `number: 2`), change `available: false` to `available: true`, and add its `subjects` array (using the same format as Semester 1).

Create matching folders under `public/pyqs/semester-2/<subject-id>/` and push to GitHub.

---

## Local Development

```bash
npm install
npm run dev
```

To build locally for production:

```bash
npm run build
npm run preview
```

---

## Deploy to GitHub Pages

1. Create a new public GitHub repository (e.g. `exam-buddy`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: EXAM BUDDY"
   git branch -M main
   git remote add origin https://github.com/<your-username>/exam-buddy.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Every push to `main` automatically runs `.github/workflows/deploy.yml`, sets the correct `VITE_BASE_PATH` for your repository subpath, builds `dist/`, and deploys to:
   ```text
   https://<your-username>.github.io/<repo-name>/
   ```

---

Made with purpose. Built for students.
