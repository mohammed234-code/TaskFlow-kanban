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

A vanilla HTML, CSS, and JavaScript Kanban board (`To Do`, `In Progress`, and `Done`) built as part of the SkillMe Web Development Internship.

## Week 2 Features
- Add new tasks from the header form without reloading the page (rejects empty titles)
- Move tasks left and right between `To Do`, `In Progress`, and `Done`
- Delete tasks with a `window.confirm()` prompt before removal
- Event delegation on `.board` using `data-id` and button `data-*` attributes
- Live column task counts driven by a single `tasks` array and `renderBoard()`
- `localStorage` persistence with an in-memory fallback for sandboxed previews (such as TrebEdit)

## Project Structure
- `index.html` — Board layout, header form, and three status columns
- `style.css` — Dark/navy/gold theme, CSS Grid columns, priority badges, and action button styles
- `script.js` — Task state, delegated click handling, rendering, and storage helpers

## How to Run
1. Open `index.html` in a browser (or preview inside TrebEdit).
2. Add a task, move it across columns, or delete it to test the board.

# TaskFlow-kanban

A vanilla HTML, CSS, and JavaScript Kanban board (`To Do`, `In Progress`, and `Done`) built as part of the SkillMe Web Development Internship.

## Features
- Add new tasks from the header form without reloading the page (rejects empty titles)
- Move tasks left and right between `To Do`, `In Progress`, and `Done`
- Delete tasks with a `window.confirm()` prompt before removal
- Event delegation on `.board` using `data-id` and button `data-*` attributes
- Live column task counts driven by a single `tasks` array and `renderBoard()`

## Week 3 Additions
- **Persistent storage:** Saves and loads tasks with `localStorage` (`JSON.stringify` / `JSON.parse`) so changes survive page refreshes (with an in-memory fallback for sandboxed previews such as TrebEdit)
- **Starter task import:** Fetches 5 sample tasks from `https://jsonplaceholder.typicode.com/todos?_limit=5` using `fetch` and `async/await`, mapping completed items to `Done` and incomplete items to `To Do`
- **Loading & error states:** Shows `Importing...` while fetching and a friendly error message inside `try/catch` if the request fails
- **Live search:** Filters visible task cards case-insensitively by title as you type without modifying saved data

## Project Structure
- `index.html` — Board layout, header form, search/import toolbar, and three status columns
- `style.css` — Dark/navy/gold theme, CSS Grid columns, priority badges, toolbar, and action button styles
- `script.js` — Task state, `localStorage` persistence, API import, live search, delegated click handling, and rendering

## How to Run
1. Open `index.html` in a browser (or preview inside TrebEdit).
2. Add a task, move or delete it, and refresh the page to confirm persistence.
3. Click **Import sample tasks** to load starter tasks from JSONPlaceholder, then use the search box to filter cards live.



## Internship

This project was built during the remote [web development internship](https://www.skill-me-intern.in/internships/full-stack-web-development?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe web development internship](https://img.shields.io/static/v1?label=SkillMe&message=web%20development%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=5155)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=5155