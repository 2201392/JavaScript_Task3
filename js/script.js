
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const title = document.getElementById("helloTitle");

btn1.addEventListener("click", () => {
  title.style.textAlign = "center";
  title.style.color = "#1c7d4d"; // أخضر
});

btn2.addEventListener("click", () => {
  title.style.textAlign = "right";
  title.style.color = "#2980b9"; // أزرق
});

btn3.addEventListener("click", () => {
  title.style.textAlign = "left";
  title.style.color = "#c0392b"; // أحمر
});

// ==== To Do List ====
const taskInput = document.getElementById("taskInput");
const enterBtn = document.getElementById("enterBtn");
const taskList = document.getElementById("taskList");


let tasks = ["fdgfg", "dfgdfg", "dfgdfg", "ertr"];

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.textContent = task;

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "✕";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function addTask() {
  const value = taskInput.value.trim();
  if (value === "") return;

  tasks.push(value);
  taskInput.value = "";
  renderTasks();
}

enterBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});


renderTasks();