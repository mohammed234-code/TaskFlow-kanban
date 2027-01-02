# TaskFlow-kanban

A vanilla HTML, CSS, and JavaScript Kanban board (`To Do`, `In Progress`, and `Done`) built as part of the SkillMe Web Development Internship.

## Weekly Progression
- **Week 1 (Layout & Styling):** Built the static 3-column Kanban layout with CSS Grid (`To Do`, `In Progress`, `Done`), sample task cards with priority labels (`Low`, `Medium`, `High`), header add-task form UI, and responsive stacking below `700px`.
- **Week 2 (Interactive State):** Replaced static cards with a single `tasks` array and `renderBoard()`, adding task creation (rejecting empty titles), left/right column movement, `window.confirm()` deletion, live column counts, and event delegation on `.board`.
- **Week 3 (Persistence, API Import & Search):** Added `localStorage` persistence (`JSON.stringify` / `JSON.parse` with an in-memory fallback for sandboxed previews like TrebEdit), `Import sample tasks` from JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos?_limit=5`) with `Importing...` loading and `try/catch` error states, and case-insensitive live search filtering.

## Project Structure
- `index.html` — Board layout, header form, search/import toolbar, and three status columns
- `style.css` — Dark/navy/gold theme, CSS Grid columns, priority badges, toolbar, and action button styles
- `script.js` — Task state, `localStorage` persistence, API import, live search, delegated click handling, and rendering

## How to Run
1. Open `index.html` in a browser (or preview inside TrebEdit).
2. Add a task, move or delete it, and refresh the page to verify `localStorage` persistence.
3. Click **Import sample tasks** to load starter tasks from JSONPlaceholder, then type in the search box to filter cards live.

## Internship

This project was built during the remote [web development internship](https://www.skill-me-intern.in/internships/full-stack-web-development?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe web development internship](https://img.shields.io/static/v1?label=SkillMe&message=web%20development%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=5155)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=5155
