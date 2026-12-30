const STORAGE_KEY = "taskflow_kanban_v1";

const STATUS_META = [
  { status: "todo", label: "To Do" },
  { status: "doing", label: "In Progress" },
  { status: "done", label: "Done" }
];

const DEFAULT_TASKS = [
  { id: "1", title: "Draft sprint backlog", priority: "high", dueDate: "2026-12-31", dueLabel: "Dec 31, 2026", status: "todo" },
  { id: "2", title: "Set up GitHub repository", priority: "medium", dueDate: "2026-12-31", dueLabel: "Dec 31, 2026", status: "todo" },
  { id: "3", title: "Collect UI color references", priority: "low", dueDate: "2027-01-02", dueLabel: "Jan 2, 2027", status: "todo" },
  { id: "4", title: "Build Kanban CSS Grid layout", priority: "high", dueDate: "2027-01-01", dueLabel: "Jan 1, 2027", status: "doing" },
  { id: "5", title: "Review accessibility contrast", priority: "medium", dueDate: "2027-01-03", dueLabel: "Jan 3, 2027", status: "doing" },
  { id: "6", title: "Initialize project folder", priority: "low", dueDate: "2026-12-29", dueLabel: "Dec 29, 2026", status: "done" }
];

let memoryTasks = null;
let tasks = loadTasks();
let draggedTaskId = null;

function readStorage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // TrebEdit preview can block localStorage; keep state in memory
  }
}

function loadTasks() {
  const raw = readStorage();
  if (!raw) {
    if (memoryTasks) return [...memoryTasks];
    memoryTasks = [...DEFAULT_TASKS];
    writeStorage(JSON.stringify(memoryTasks));
    return [...memoryTasks];
  }
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryTasks = parsed;
      return [...parsed];
    }
  } catch {
    // Fall back to defaults on invalid JSON
  }
  memoryTasks = [...DEFAULT_TASKS];
  return [...memoryTasks];
}

function saveTasks() {
  memoryTasks = [...tasks];
  writeStorage(JSON.stringify(tasks));
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function formatPriority(priority) {
  const p = ["low", "medium", "high"].includes(priority) ? priority : "medium";
  return p.charAt(0).toUpperCase() + p.slice(1);
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function formatShortDate(isoDate) {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "Today";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function addTask(title, priority) {
  const cleanTitle = title.trim();
  if (!cleanTitle) return;

  const iso = todayIso();
  tasks.unshift({
    id: String(Date.now()),
    title: cleanTitle,
    priority: ["low", "medium", "high"].includes(priority) ? priority : "medium",
    dueDate: iso,
    dueLabel: formatShortDate(iso),
    status: "todo"
  });

  saveTasks();
  renderBoard();
}

function moveTask(id, nextStatus) {
  const valid = STATUS_META.some((c) => c.status === nextStatus);
  const task = tasks.find((t) => t.id === id);
  if (!task || !valid || task.status === nextStatus) return;

  task.status = nextStatus;
  saveTasks();
  renderBoard();
}

function deleteTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  if (!window.confirm(`Delete "${task.title}"?`)) return;

  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderBoard();
}

function createCardElement(task) {
  const article = document.createElement("article");
  article.className = "task-card";
  article.draggable = true;
  article.dataset.id = task.id;

  const idx = STATUS_META.findIndex((c) => c.status === task.status);
  const prevCol = idx > 0 ? STATUS_META[idx - 1] : null;
  const nextCol = idx < STATUS_META.length - 1 ? STATUS_META[idx + 1] : null;

  article.innerHTML = `
    <h3 class="task-title">${escapeHtml(task.title)}</h3>
    <div class="task-meta">
      <span class="priority priority-${escapeHtml(task.priority)}">${formatPriority(task.priority)}</span>
      <time datetime="${escapeHtml(task.dueDate)}">${escapeHtml(task.dueLabel)}</time>
    </div>
    <div class="task-actions">
      ${prevCol ? `<button type="button" class="btn-move" data-move="${prevCol.status}">← ${prevCol.label}</button>` : ""}
      ${nextCol ? `<button type="button" class="btn-move" data-move="${nextCol.status}">${nextCol.label} →</button>` : ""}
      <button type="button" class="btn-delete" data-delete="true">Delete</button>
    </div>
  `;

  article.addEventListener("dragstart", () => {
    draggedTaskId = task.id;
    article.classList.add("is-dragging");
  });

  article.addEventListener("dragend", () => {
    draggedTaskId = null;
    article.classList.remove("is-dragging");
  });

  return article;
}

function renderBoard() {
  STATUS_META.forEach(({ status }) => {
    const column = document.querySelector(`.column[data-status="${status}"]`);
    if (!column) return;

    const cardsContainer = column.querySelector(".column-cards");
    const countEl = column.querySelector(".task-count");
    const columnTasks = tasks.filter((t) => t.status === status);

    if (countEl) {
      countEl.textContent = `(${columnTasks.length})`;
    }

    if (cardsContainer) {
      cardsContainer.innerHTML = "";
      columnTasks.forEach((task) => {
        cardsContainer.appendChild(createCardElement(task));
      });
    }
  });
}

function setupBoardDelegation() {
  const board = document.querySelector(".board");
  if (!board) return;

  board.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const card = btn.closest(".task-card[data-id]");
    const id = card?.dataset.id;
    if (!id) return;

    if (btn.dataset.delete) {
      deleteTask(id);
    } else if (btn.dataset.move) {
      moveTask(id, btn.dataset.move);
    }
  });
}

function setupColumnDropZones() {
  document.querySelectorAll(".column").forEach((column) => {
    const status = column.dataset.status;

    column.addEventListener("dragover", (e) => {
      e.preventDefault();
      column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", () => {
      column.classList.remove("drag-over");
    });

    column.addEventListener("drop", (e) => {
      e.preventDefault();
      column.classList.remove("drag-over");
      if (draggedTaskId && status) {
        moveTask(draggedTaskId, status);
      }
    });
  });
}

function setupForm() {
  const form = document.querySelector(".add-task-form");
  const input = document.getElementById("task-input");
  const prioritySelect = document.getElementById("priority-select");
  if (!form || !input || !prioritySelect) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addTask(input.value, prioritySelect.value);
    input.value = "";
    input.focus();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupForm();
  setupBoardDelegation();
  setupColumnDropZones();
  renderBoard();
});
