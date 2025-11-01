// Get tasks from localStorage or empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to create task object
const createTask = (title, desc, category = "Other", dueDate) => ({
  title,
  desc,
  category,
  dueDate,
  completed: false,
});

// Display tasks
const displayTasks = (taskArray = tasks) => {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  taskArray.forEach((task, index) => {
    const li = document.createElement("li");
    li.draggable = true;
    li.dataset.index = index;
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
            <div>
                <strong>${task.title}</strong> (${task.category}) - ${
      task.desc
    } - Due: ${task.dueDate}
            </div>
            <div class="task-buttons">
                <button class="completeBtn">${
                  task.completed ? "Undo" : "Complete"
                }</button>
                <button class="deleteBtn">Delete</button>
            </div>
        `;
    taskList.appendChild(li);

    // Drag events
    li.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", index);
    });
  });

  updateProgress();
  localStorage.setItem("tasks", JSON.stringify(tasks));
  addEventListeners();
};

// Add button listeners
function addEventListeners() {
  document.querySelectorAll(".completeBtn").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      tasks[i].completed = !tasks[i].completed;
      displayTasks();
    });
  });

  document.querySelectorAll(".deleteBtn").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      tasks.splice(i, 1);
      displayTasks();
    });
  });
}

// Add task
document.getElementById("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;
  const category = document.getElementById("category").value;
  const dueDate = document.getElementById("dueDate").value;

  tasks = [...tasks, createTask(title, desc, category, dueDate)];
  displayTasks();
  e.target.reset();
});

// Filter by category
document.getElementById("filterCategory").addEventListener("change", (e) => {
  const value = e.target.value;
  if (value === "All") displayTasks();
  else displayTasks(tasks.filter((task) => task.category === value));
});

// Progress bar
function updateProgress() {
  const completed = tasks.filter((t) => t.completed).length;
  const progress = tasks.length ? (completed / tasks.length) * 100 : 0;
  document.getElementById("progressBar").style.width = progress + "%";
}

// Drag and drop reorder
const taskList = document.getElementById("taskList");
taskList.addEventListener("dragover", (e) => e.preventDefault());
taskList.addEventListener("drop", (e) => {
  e.preventDefault();
  const fromIndex = e.dataTransfer.getData("text");
  const toIndex = Array.from(taskList.children).indexOf(e.target.closest("li"));
  if (toIndex === -1 || fromIndex === toIndex) return;

  const [movedTask] = tasks.splice(fromIndex, 1);
  tasks.splice(toIndex, 0, movedTask);
  displayTasks();
});

// Initial display
displayTasks();
