# TaskFlow-kanban

A vanilla HTML, CSS, and JavaScript Kanban board (`To Do`, `In Progress`, and `Done`) built as part of the SkillMe Web Development Internship[span_0](start_span)[span_0](end_span)[span_1](start_span)[span_1](end_span).

## Weekly Progression
- **Week 1 (Layout & Styling):** Built the static 3-column Kanban layout with CSS Grid (`To Do`, `In Progress`, `Done`), sample task cards with priority labels (`Low`, `Medium`, `High`), header add-task form UI, and responsive stacking below `700px`[span_2](start_span)[span_2](end_span)[span_3](start_span)[span_3](end_span)[span_4](start_span)[span_4](end_span).
- **Week 2 (Interactive State):** Replaced static cards with a single `tasks` array and `renderBoard()`, adding task creation (rejecting empty titles), left/right column movement, `window.confirm()` deletion, live column counts, and event delegation on `.board`[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span)[span_7](start_span)[span_7](end_span).
- **Week 3 (Persistence, API Import & Search):** Added `localStorage` persistence (`JSON.stringify` / `JSON.parse` with an in-memory fallback for sandboxed previews like TrebEdit), `Import sample tasks` from JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos?_limit=5`) with `Importing...` loading and `try/catch` error states, and case-insensitive live search filtering[span_8](start_span)[span_8](end_span)[span_9](start_span)[span_9](end_span)[span_10](start_span)[span_10](end_span).

## Project Structure
- `index.html` — Board layout, header form, search/import toolbar, and three status columns[span_11](start_span)[span_11](end_span)[span_12](start_span)[span_12](end_span)
- `style.css` — Dark/navy/gold theme, CSS Grid columns, priority badges, toolbar, and action button styles[span_13](start_span)[span_13](end_span)[span_14](start_span)[span_14](end_span)
- `script.js` — Task state, `localStorage` persistence, API import, live search, delegated click handling, and rendering[span_15](start_span)[span_15](end_span)[span_16](start_span)[span_16](end_span)

## How to Run
1. Open `index.html` in a browser (or preview inside TrebEdit)[span_17](start_span)[span_17](end_span).
2. Add a task, move or delete it, and refresh the page to verify `localStorage` persistence[span_18](start_span)[span_18](end_span)[span_19](start_span)[span_19](end_span).
3. Click **Import sample tasks** to load starter tasks from JSONPlaceholder, then type in the search box to filter cards live[span_20](start_span)[span_20](end_span)[span_21](start_span)[span_21](end_span)[span_22](start_span)[span_22](end_span).

## Internship

This project was built during the remote [web development internship](https://www.skill-me-intern.in/internships/full-stack-web-development?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team[span_23](start_span)[span_23](end_span).

[![SkillMe web development internship](https://img.shields.io/static/v1?label=SkillMe&message=web%20development%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=5155)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=5155[span_24](start_span)[span_24](end_span)
