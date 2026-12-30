# TaskFlow — Kanban Board (Week 1)

Static Kanban board layout built with HTML and CSS for the SkillMe Web Development internship.

## Features
- Three columns: **To Do**, **In Progress**, and **Done** with task counts
- 6 sample task cards with **Low**, **Medium**, and **High** priority badges and due dates
- Header add-task form (static UI for Week 1)
- Responsive layout: 3 columns side by side on desktop, stacked below `700px`

## How to View
Open `index.html` in any web browser (or preview in TrebEdit).

# TaskFlow-kanban

A vanilla HTML, CSS, and JavaScript Kanban board (`To Do`, `In Progress`, and `Done`) built as part of the SkillMe Web Development Internship[span_2](start_span)[span_2](end_span).

## Week 2 Features
- Add new tasks from the header form without reloading the page (rejects empty titles)[span_3](start_span)[span_3](end_span)[span_4](start_span)[span_4](end_span)
- Move tasks left and right between `To Do`, `In Progress`, and `Done`[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span)
- Delete tasks with a `window.confirm()` prompt before removal[span_7](start_span)[span_7](end_span)[span_8](start_span)[span_8](end_span)
- Event delegation on `.board` using `data-id` and button `data-*` attributes[span_9](start_span)[span_9](end_span)[span_10](start_span)[span_10](end_span)
- Live column task counts driven by a single `tasks` array and `renderBoard()`[span_11](start_span)[span_11](end_span)[span_12](start_span)[span_12](end_span)
- `localStorage` persistence with an in-memory fallback for sandboxed previews (such as TrebEdit)

## Project Structure
- `index.html` — Board layout, header form, and three status columns[span_13](start_span)[span_13](end_span)[span_14](start_span)[span_14](end_span)
- `style.css` — Dark/navy/gold theme, CSS Grid columns, priority badges, and action button styles[span_15](start_span)[span_15](end_span)
- `script.js` — Task state, delegated click handling, rendering, and storage helpers[span_16](start_span)[span_16](end_span)[span_17](start_span)[span_17](end_span)

## How to Run
1. Open `index.html` in a browser (or preview inside TrebEdit).
2. Add a task, move it across columns, or delete it to test the board.

## Internship
SkillMe Internship Program — **TaskFlow: Collaborative Sprint & Kanban Workspace** (Web Development track, Week 2 submission by Mohammed Adeoye)[span_18](start_span)[span_18](end_span)[span_19](start_span)[span_19](end_span)[span_20](start_span)[span_20](end_span).

## Internship

This project was built during the remote [web development internship](https://www.skill-me-intern.in/internships/full-stack-web-development?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe web development internship](https://img.shields.io/static/v1?label=SkillMe&message=web%20development%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=5155)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=5155
