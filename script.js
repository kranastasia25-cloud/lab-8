
const input = document.getElementById("taskInput");
const addButton = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const filterAll = document.getElementById("filterAll");
const filterCompleted = document.getElementById("filterCompleted");
const filterUncompleted = document.getElementById("filterUncompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Отступы между кнопками фильтров
if (filterAll && filterCompleted && filterUncompleted) {
    filterAll.style.marginRight = "5px";
    filterCompleted.style.marginRight = "5px";
}

// Сохранение задач
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Отображение задач
function showTasks() {
    taskList.innerHTML = "";

    // Прокрутка длинного списка задач
    taskList.style.maxHeight = "300px";
    taskList.style.overflowY = "auto";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed === true);
    }

    if (currentFilter === "uncompleted") {
        filteredTasks = tasks.filter(task => task.completed === false);
    }

    filteredTasks.forEach(taskObject => {
        let newTask = document.createElement("li");

        // Создание текста задачи
        let taskText = document.createElement("span");
        taskText.textContent = taskObject.text;

        taskText.style.flex = "1 1 120px";
        taskText.style.minWidth = "0";
        taskText.style.overflowWrap = "anywhere";

        newTask.appendChild(taskText);
        newTask.style.flexWrap = "wrap";
        newTask.style.gap = "10px";

        if (taskObject.completed) {
            newTask.classList.add("completed");
        }

        // Кнопка удаления
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.style.flexShrink = "0";
        newTask.appendChild(deleteButton);

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item !== taskObject);
            saveTasks();
            showTasks();
        });

        // Кнопка выполнения
        let doneButton = document.createElement("button");
        doneButton.textContent = "Выполнено";
        doneButton.style.flexShrink = "0";
        newTask.appendChild(doneButton);

        doneButton.addEventListener("click", () => {
            taskObject.completed = !taskObject.completed;
            saveTasks();
            showTasks();
        });

        taskList.appendChild(newTask);
    });
}

// Добавление задачи
addButton.addEventListener("click", () => {
    let task = input.value;

    if (task.trim() === "") {
        return;
    }

    let taskObject = {
        text: task,
        completed: false
    };

    tasks.push(taskObject);

    saveTasks();
    showTasks();

    input.value = "";
});

// Фильтр "Все"
if (filterAll) {
    filterAll.addEventListener("click", () => {
        currentFilter = "all";

        filterAll.classList.add("active");

        if (filterCompleted) {
            filterCompleted.classList.remove("active");
        }

        if (filterUncompleted) {
            filterUncompleted.classList.remove("active");
        }

        showTasks();
    });
}

// Фильтр "Выполненные"
if (filterCompleted) {
    filterCompleted.addEventListener("click", () => {
        currentFilter = "completed";

        if (filterAll) {
            filterAll.classList.remove("active");
        }

        filterCompleted.classList.add("active");

        if (filterUncompleted) {
            filterUncompleted.classList.remove("active");
        }

        showTasks();
    });
}

// Фильтр "Невыполненные"
if (filterUncompleted) {
    filterUncompleted.addEventListener("click", () => {
        currentFilter = "uncompleted";

        if (filterAll) {
            filterAll.classList.remove("active");
        }

        if (filterCompleted) {
            filterCompleted.classList.remove("active");
        }

        filterUncompleted.classList.add("active");

        showTasks();
    });
}

// Первоначальное отображение задач
showTasks();
