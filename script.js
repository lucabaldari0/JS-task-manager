document.addEventListener("DOMContentLoaded", function () {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let currentFilter = "all";

    const body = document.body;
    const themeToggle = document.getElementById("themeToggle");
    const taskInput = document.getElementById("taskInput");
    const addButton = document.getElementById("addButton");
    const searchInput = document.getElementById("searchInput");
    const taskList = document.getElementById("taskList");
    const filterButtons = document.querySelectorAll(".filters button");

    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark");
    }

    themeToggle.addEventListener("click", function () {
        body.classList.toggle("dark");
        if (body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = "";
        const searchText = searchInput.value.toLowerCase();

        tasks
            .filter(task => {
                if (currentFilter === "completed") return task.completed;
                if (currentFilter === "active") return !task.completed;
                return true;
            })
            .filter(task => task.text.toLowerCase().includes(searchText))
            .forEach((task, index) => {

                const li = document.createElement("li");

                const left = document.createElement("div");
                left.className = "task-left";

                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.checked = task.completed;
                checkbox.addEventListener("change", function () {
                    tasks[index].completed = checkbox.checked;
                    saveTasks();
                    renderTasks();
                });

                const span = document.createElement("span");
                span.textContent = task.text;
                if (task.completed) {
                    span.classList.add("completed");
                }

                left.appendChild(checkbox);
                left.appendChild(span);

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "X";
                deleteBtn.className = "delete-btn";
                deleteBtn.addEventListener("click", function () {
                    tasks.splice(index, 1);
                    saveTasks();
                    renderTasks();
                });

                li.appendChild(left);
                li.appendChild(deleteBtn);
                taskList.appendChild(li);
            });
    }

    function addTask() {
        const text = taskInput.value.trim();
        if (text === "") return;

        tasks.push({ text: text, completed: false });
        taskInput.value = "";
        saveTasks();
        renderTasks();
    }

    addButton.addEventListener("click", addTask);

    taskInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            addTask();
        }
    });

    searchInput.addEventListener("input", renderTasks);

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            currentFilter = this.dataset.filter;
            renderTasks();
        });
    });

    renderTasks();
});
