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
  submitButton: document.querySelector("#task-form button[type='submit']"),
  formTitle: document.querySelector("#form-title"),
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
let editingTaskId = null;

function loadTasks() {
  try {
    let saved = localStorage.getItem(STORAGE_KEY);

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

function focusTaskButton(taskId, buttonClass) {
  const card = [...document.querySelectorAll(".task-card")].find(
    (item) => item.dataset.taskId === taskId,
  );

  const button = card?.querySelector(buttonClass);

  if (button) {
    button.focus();
  } else {
    elements.addButton.focus();
  }
}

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

  const editButton = document.createElement("button");
  editButton.className = "edit-button";
  editButton.type = "button";
  editButton.textContent = "Editar";
  editButton.setAttribute("aria-label", `Editar tarea: ${task.name}`);

  editButton.addEventListener("click", () => editTask(task.id));

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "Eliminar";
  deleteButton.setAttribute("aria-label", `Eliminar tarea: ${task.name}`);

  deleteButton.addEventListener("click", () => deleteTask(task.id));

  actions.append(toggleButton, editButton, deleteButton);

  item.append(topLine, date, actions);

  return item;
}

function renderTasks() {
  elements.pendingList.replaceChildren();
  elements.completedList.replaceChildren();

  const ordered = [...tasks].sort((first, second) =>
    first.dueDate.localeCompare(second.dueDate),
  );

  const pending = ordered.filter((task) => !task.completed);
  const completed = ordered.filter((task) => task.completed);

  pending.forEach((task) => elements.pendingList.append(createTaskCard(task)));

  completed.forEach((task) =>
    elements.completedList.append(createTaskCard(task)),
  );

  elements.pendingEmpty.hidden = pending.length > 0;
  elements.completedEmpty.hidden = completed.length > 0;
}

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

  [elements.nameInput, elements.subjectInput, elements.dateInput].forEach(
    (field) => {
      field.removeAttribute("aria-invalid");
    },
  );
}

function resetFormMode() {
  editingTaskId = null;
  elements.submitButton.textContent = "Guardar tarea";
  elements.formTitle.textContent = "Agregar una tarea";
}

function editTask(taskId) {
  const task = tasks.find((item) => item.id === taskId);

  if (!task) return;

  editingTaskId = taskId;

  elements.nameInput.value = task.name;
  elements.subjectInput.value = task.subject;
  elements.dateInput.value = task.dueDate;

  clearFormError();

  elements.submitButton.textContent = "Guardar cambios";
  elements.formTitle.textContent = "Editar tarea";

  setFormOpen(true);
  announce(`Editando tarea: ${task.name}.`);
}

function deleteTask(taskId) {
  const task = tasks.find((item) => item.id === taskId);

  if (!task) return;

  const confirmed = window.confirm(
    `¿Estás seguro de que deseas eliminar la tarea "${task.name}"?`,
  );

  if (!confirmed) return;

  tasks = tasks.filter((item) => item.id !== taskId);

  const wasSaved = saveTasks();

  renderTasks();

  announce(
    wasSaved
      ? `Tarea eliminada: ${task.name}.`
      : `Tarea eliminada: ${task.name}. No se pudo guardar el cambio en este navegador.`,
  );

  const firstCard = document.querySelector(".task-card");

  if (firstCard) {
    firstCard.querySelector("button")?.focus();
  } else {
    elements.addButton.focus();
  }
}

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

  // Si estamos editando, actualizamos la tarea existente.
  if (editingTaskId !== null) {
    const task = tasks.find((item) => item.id === editingTaskId);

    if (!task) {
      resetFormMode();
      return;
    }

    task.name = name;
    task.subject = subject;
    task.dueDate = dueDate;

    const taskId = task.id;
    const wasSaved = saveTasks();

    renderTasks();
    elements.form.reset();
    resetFormMode();

    announce(
      wasSaved
        ? `Cambios guardados: ${name}.`
        : `Cambios realizados en ${name}, pero no se pudieron guardar en este navegador.`,
    );

    setFormOpen(false);
    focusTaskButton(taskId, ".edit-button");
    return;
  }

  // Si no estamos editando, creamos una tarea nueva.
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

  setFormOpen(false);
}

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

  focusTaskButton(taskId, ".status-button");
}

elements.addButton.addEventListener("click", () => {
  resetFormMode();
  elements.form.reset();
  clearFormError();
  setFormOpen(true);
});

elements.cancelButton.addEventListener("click", () => {
  clearFormError();
  elements.form.reset();
  resetFormMode();
  setFormOpen(false);
});

elements.form.addEventListener("submit", addTask);
elements.form.addEventListener("input", clearFormError);

renderTasks();
