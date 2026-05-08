const API = "https://task-backend-eh2r.onrender.com/tasks";
let currentFilter = "all";

/* LOAD TASKS FROM DATABASE */
async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task._id;

    li.innerHTML = `
      <span class="task-text ${task.completed ? "completed" : ""}">
        ${task.text}
      </span>
      <div class="btn-group">
        <button class="complete-btn" onclick="toggleComplete(this)">Done</button>
        <button class="edit-btn" onclick="editTask(this)">Edit</button>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  applyFilter();
}

/* ADD TASK (DATABASE ME SAVE HOGA) */
async function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text === "") return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  input.value = "";
  loadTasks();
}

/* TOGGLE COMPLETE (DATABASE UPDATE) */
async function toggleComplete(btn) {
  const task = btn.closest(".task-item");
  const id = task.dataset.id;
  const text = task.querySelector(".task-text");

  const completed = !text.classList.contains("completed");

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });

  loadTasks();
}

/* EDIT TASK (DATABASE UPDATE) */
async function editTask(btn) {
  const task = btn.closest(".task-item");
  const id = task.dataset.id;
  const textSpan = task.querySelector(".task-text");

  const newText = prompt("Edit your task:", textSpan.textContent);

  if (newText !== null && newText.trim() !== "") {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newText.trim() }),
    });

    loadTasks();
  }
}

/* DELETE TASK (DATABASE DELETE) */
async function deleteTask(btn) {
  const task = btn.closest(".task-item");
  const id = task.dataset.id;

  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  loadTasks();
}

/* FILTER SYSTEM (SAME AS YOURS) */
function filterTasks(type) {
  currentFilter = type;

  document
    .querySelectorAll(".filter-btn")
    .forEach((btn) => btn.classList.remove("active-filter"));

  event.target.classList.add("active-filter");

  applyFilter();
}

function applyFilter() {
  const tasks = document.querySelectorAll(".task-item");

  tasks.forEach((task) => {
    const isCompleted = task
      .querySelector(".task-text")
      .classList.contains("completed");

    if (currentFilter === "all") {
      task.style.display = "flex";
    } else if (currentFilter === "active") {
      task.style.display = isCompleted ? "none" : "flex";
    } else if (currentFilter === "completed") {
      task.style.display = isCompleted ? "flex" : "none";
    }
  });
}

/* ENTER KEY SUPPORT */
document.getElementById("taskInput").addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

/* LOAD ON START */
loadTasks();

/* FILTER BUTTONS */
document
  .querySelectorAll(".filter-btn")
  .forEach((btn) => btn.addEventListener("click", filterTasks));

/* ADD BUTTON */
document.getElementById("taskInput").addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});
