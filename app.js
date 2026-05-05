const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const numbers = document.getElementById("numbers");
const progress = document.getElementById("progress");

let tasks = [];

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const taskText = input.value.trim();
    if (taskText === "") return;

    const task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);
    input.value = "";

    renderTasks();
});

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        span.addEventListener("click", () => {
            task.completed = !task.completed;
            renderTasks();
        });

        const delBtn = document.createElement("button");
        delBtn.textContent = "x";

        delBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;

    numbers.textContent = `${completed}/${total}`;

    const percent = total === 0 ? 0 : (completed / total) * 100;
    progress.style.width = percent + "%";
}