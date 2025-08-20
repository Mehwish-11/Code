document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");

    // Load tasks from local storage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    renderTasks();

    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTask();
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === "") return;

        const task = { text: taskText, completed: false };
        tasks.push(task);
        saveTasks();
        renderTasks();
        taskInput.value = "";
    }

    function toggleTask(index) {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = "";
        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.className = `task ${task.completed ? "completed" : ""}`;

            const span = document.createElement("span");
            span.textContent = task.text;
            span.addEventListener("click", () => toggleTask(index));

            const delBtn = document.createElement("button");
            delBtn.innerHTML = "&#10005;";
            delBtn.addEventListener("click", () => deleteTask(index));

            li.appendChild(span);
            li.appendChild(delBtn);
            taskList.appendChild(li);
        });
    }
});
