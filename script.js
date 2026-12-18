let taskInput = document.getElementById("taskInput");
let addButton = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

let currentFilter = "all";

let tasks = [];
let savedTasks = localStorage.getItem("tasks");
if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
}
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
if (
    currentFilter === "all" ||
    (currentFilter === "completed" && task.completed) ||
    (currentFilter === "uncompleted" && !task.completed)
) {

        let li = document.createElement("li");
        let taskName = document.createElement("span");
        taskName.textContent = task.text;
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";

        if (task.completed) {
            li.classList.add("completed");
        }

        taskName.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            showTasks();
        });

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });
        li.appendChild(taskName);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
}});
}

addButton.addEventListener("click", function() {
    let taskText = taskInput.value;
    if (taskText !== "") {
        let task = {
            text: taskText,
            completed: false
        };
        tasks.push(task);
        saveTasks();
        showTasks();
        taskInput.value = "";
    }

});

document.getElementById("filterAll").addEventListener("click", function() {
    currentFilter = "all";
    showTasks();
});

document.getElementById("filterCompleted").addEventListener("click", function() {
    currentFilter = "completed";
    showTasks();
});

document.getElementById("filterUncompleted").addEventListener("click", function() {
    currentFilter = "uncompleted";
    showTasks();
});

showTasks();