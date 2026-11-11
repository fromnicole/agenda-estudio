const STORAGE_KEY = "agenda-estudio-tareas-v1";
const PREVIOUS_STORAGE_KEY = "paso-tareas-v1";
const SAMPLE_TASK = {
  id: "tarea-ejemplo",
  name: "Leer capítulo 3 de Biología",
  subject: "Biología Celular",
  dueDate: "2026-11-20",
  completed: false,
};

// Referencias a los elementos que usa la interacción.
const elements = {
  addButton: document.querySelector("#show-form"),
  cancelButton: document.querySelector("#cancel-form"),
  formPanel: document.querySelector("#task-form-panel"),
  form: document.querySelector("#task-form"),
  nameInput: document.querySelector("#task-name"),
  subjectInput: document.querySelector("#task-subject"),
  dateInput: document.querySelector("#task-date"),
  formError: document.querySelector("#form-error"),
  statusMessage: document.querySelector("#status-message"),
  pendingList: document.querySelector("#pending-list"),
  completedList: document.querySelector("#completed-list"),
  pendingEmpty: document.querySelector("#pending-empty"),
  completedEmpty: document.querySelector("#completed-empty"),
};

let tasks = loadTasks();

// Guarda tareas de forma local y conserva los datos de la primera versión, "Paso".
function loadTasks() {
  try {
    let saved = localStorage.getItem(STORAGE_KEY);

    // Conserva tareas guardadas con el nombre anterior del prototipo.
    if (saved === null) {
      saved = localStorage.getItem(PREVIOUS_STORAGE_KEY);
      if (saved !== null) {
        localStorage.setItem(STORAGE_KEY, saved);
        localStorage.removeItem(PREVIOUS_STORAGE_KEY);
      }
    }

    if (saved === null) return [SAMPLE_TASK];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [SAMPLE_TASK];
  } catch {
    return [SAMPLE_TASK];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}

// Los mensajes se muestran y anuncian sin sacar el foco del control actual.
function announce(message) {
  elements.statusMessage.textContent = message;
}

function formatDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

// Construye cada tarea con texto plano para que los datos escritos no se interpreten como HTML.
function createTaskCard(task) {
  const item = document.createElement("li");
  item.className = "task-card";
  item.dataset.taskId = task.id;
  item.dataset.status = task.completed ? "terminada" : "pendiente";

  const topLine = document.createElement("div");
  topLine.className = "task-topline";

  const textGroup = document.createElement("div");
  const subject = document.createElement("p");
  subject.className = "task-subject";
  subject.textContent = task.subject;

  const title = document.createElement("h3");
  title.className = "task-title";
  title.textContent = task.name;
  textGroup.append(subject, title);

  const badge = document.createElement("span");
  badge.className = "status-badge";
  badge.textContent = task.completed ? "Terminada" : "Pendiente";
  topLine.append(textGroup, badge);

  const date = document.createElement("p");
  date.className = "task-date";
  date.textContent = `Fecha de entrega: ${formatDate(task.dueDate)}`;

  const actions = document.createElement("div");
  actions.className = "task-actions";
  const toggleButton = document.createElement("button");
  toggleButton.className = "status-button";
  toggleButton.type = "button";
  toggleButton.textContent = task.completed
    ? "Marcar como pendiente"
    : "Marcar como terminada";
  toggleButton.addEventListener("click", () => toggleTask(task.id));
  actions.append(toggleButton);

  item.append(topLine, date, actions);
  return item;
}

function renderTasks() {
  elements.pendingList.replaceChildren();
  elements.completedList.replaceChildren();

  const ordered = [...tasks].sort((first, second) => first.dueDate.localeCompare(second.dueDate));
  const pending = ordered.filter((task) => !task.completed);
  const completed = ordered.filter((task) => task.completed);

  pending.forEach((task) => elements.pendingList.append(createTaskCard(task)));
  completed.forEach((task) => elements.completedList.append(createTaskCard(task)));

  elements.pendingEmpty.hidden = pending.length > 0;
  elements.completedEmpty.hidden = completed.length > 0;
}

// Mantiene el foco al abrir y cerrar el formulario.
function setFormOpen(isOpen) {
  elements.formPanel.hidden = !isOpen;
  elements.addButton.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    elements.nameInput.focus();
  } else {
    elements.addButton.focus();
  }
}

function showFormError(message, field) {
  elements.formError.textContent = message;
  elements.formError.hidden = false;
  field.setAttribute("aria-invalid", "true");
  field.focus();
}

function clearFormError() {
  elements.formError.textContent = "";
  elements.formError.hidden = true;
  [elements.nameInput, elements.subjectInput, elements.dateInput].forEach((field) => {
    field.removeAttribute("aria-invalid");
  });
}

// Valida y agrega una tarea nueva.
function addTask(event) {
  event.preventDefault();
  clearFormError();

  const name = elements.nameInput.value.trim();
  const subject = elements.subjectInput.value.trim();
  const dueDate = elements.dateInput.value;

  if (!name) {
    showFormError("Escribe el nombre de la tarea.", elements.nameInput);
    return;
  }

  if (!subject) {
    showFormError("Escribe la asignatura.", elements.subjectInput);
    return;
  }

  if (!dueDate) {
    showFormError("Indica la fecha de entrega.", elements.dateInput);
    return;
  }

  const task = {
    id: globalThis.crypto?.randomUUID?.() ?? `tarea-${Date.now()}`,
    name,
    subject,
    dueDate,
    completed: false,
  };

  tasks.push(task);
  const wasSaved = saveTasks();
  renderTasks();
  elements.form.reset();
  announce(
    wasSaved
      ? `Tarea guardada: ${name}.`
      : `Tarea agregada: ${name}. No se pudo guardar en este navegador.`,
  );
  elements.nameInput.focus();
}

// Cambia el estado y devuelve el foco al control después de mover la tarea de lista.
function toggleTask(taskId) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;

  task.completed = !task.completed;
  const wasSaved = saveTasks();
  renderTasks();
  const statusText = task.completed ? "terminada" : "pendiente";
  announce(
    wasSaved
      ? `Tarea marcada como ${statusText}: ${task.name}.`
      : `Tarea marcada como ${statusText}: ${task.name}. No se pudo guardar en este navegador.`,
  );

  const updatedButton = [...document.querySelectorAll(".task-card")]
    .find((card) => card.dataset.taskId === taskId)
    ?.querySelector(".status-button");
  updatedButton?.focus();
}

// Conecta controles y muestra el estado inicial.
elements.addButton.addEventListener("click", () => setFormOpen(true));
elements.cancelButton.addEventListener("click", () => {
  clearFormError();
  elements.form.reset();
  setFormOpen(false);
});
elements.form.addEventListener("submit", addTask);
elements.form.addEventListener("input", clearFormError);

renderTasks();
