// Select Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create li element
  const li = document.createElement("li");
  li.className = "list-group-item";

  // Task text
  const span = document.createElement("span");
  span.textContent = taskText;

  // Buttons container
  const btnGroup = document.createElement("div");

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.className = "btn btn-success btn-sm me-2";
  completeBtn.addEventListener("click", () => {
    span.classList.toggle("completed");
  });

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✎";
  editBtn.className = "btn btn-warning btn-sm me-2";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask.trim();
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Append buttons
  btnGroup.appendChild(completeBtn);
  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(deleteBtn);

  // Append text + buttons into li
  li.appendChild(span);
  li.appendChild(btnGroup);

  // Append li to ul
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
