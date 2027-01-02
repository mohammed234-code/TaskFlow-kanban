const STORAGE_KEY = "taskflow_kanban_v1";
const IMPORT_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

const STATUS_META = [
  { status: "todo", label: "To Do" },
  { status: "doing", label: "In Progress" },
  { status: "done", label: "Done" }
];

let memoryTasks = null;
let tasks = loadTasks();
let searchQuery = "";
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
    // Sandboxed previews may block localStorage; keep state in memory
  }
}

function loadTasks() {
  const raw = readStorage();
  if (!raw) {
    return memoryTasks ? [...memoryTasks] : [];
  }
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryTasks = parsed;
      return [...parsed];
    }
  } catch {
    // Fall back to empty array on invalid JSON
  }
  return memoryTasks ? [...memoryTasks] : [];
}

function saveTasks() {
  memoryTasks = [...tasks];
  writeStorage(JSON.stringify(tasks));
}

function setStatusMessage(message, isError = false) {
  const el = document.getElementById("status-message");
  if (!el) return;
  el.textContent = message;
  el.classList.toggle("is-error", isError);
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
    id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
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

async function importSampleTasks() {
  const btn = document.getElementById("import-btn");
  if (!btn) return;

  btn.disabled = true;
  const originalText = btn.textContent;
  btn.textContent = "Importing...";
  setStatusMessage("Importing sample tasks...");

  try {
    const response = await fetch(IMPORT_URL);
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    const items = await response.json();
    if (!Array.isArray(items)) {
      throw new Error("Unexpected API response");
    }

    const iso = todayIso();
    const imported = items.map((item, idx) => ({
      id: `api-${item.id ?? Date.now()}-${idx}`,
      title: String(item.title || "Imported task").trim(),
      priority: "medium",
      dueDate: iso,
      dueLabel: formatShortDate(iso),
      status: item.completed ? "done" : "todo"
    }));

    tasks = [...imported, ...tasks];
    saveTasks();
    renderBoard();
    setStatusMessage(`Imported ${imported.length} sample tasks.`);
  } catch {
    setStatusMessage("Could not import sample tasks. Check your connection and try again.", true);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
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

function getFilteredTasks() {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return tasks;
  return tasks.filter((t) => t.title.toLowerCase().includes(q));
}

function renderBoard() {
  const visibleTasks = getFilteredTasks();

  STATUS_META.forEach(({ status }) => {
    const column = document.querySelector(`.column[data-status="${status}"]`);
    if (!column) return;

    const cardsContainer = column.querySelector(".column-cards");
    const countEl = column.querySelector(".task-count");
    const columnTasks = visibleTasks.filter((t) => t.status === status);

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

function setupToolbar() {
  const searchInput = document.getElementById("search-input");
  const importBtn = document.getElementById("import-btn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderBoard();
    });
  }

  if (importBtn) {
    importBtn.addEventListener("click", importSampleTasks);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupForm();
  setupToolbar();
  setupBoardDelegation();
  setupColumnDropZones();
  renderBoard();
});
