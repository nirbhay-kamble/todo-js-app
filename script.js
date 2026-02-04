let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

function renderTask() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <span onclick="toggleTask(${index})" class="${task.done ? 'completed' : ''}">
            ${task.text}
          </span>
          <button onclick="deleteTask(${index})">X</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    if (taskInput.value === "") return alert("Enter task!");
    tasks.push({ text: taskInput.value, done: false });
    taskInput.value = "";
    save();
}

function toggleTask(i) {
    tasks[i].done = !tasks[i].done;
    save();
}

function deleteTask(i) {
    tasks.splice(i, 1);
    save();
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTask();
}

renderTask();
