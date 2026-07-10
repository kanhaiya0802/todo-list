// Select DOM Elements
const taskInput = document.getElementById('todo-input');
const addTaskButton = document.getElementById('add-btn');
const taskList = document.getElementById('todo-list');

// Try to load saved tasks from localStorage (if any)
const storedTasks = localStorage.getItem('todos');
const taskArray = storedTasks ? JSON.parse(storedTasks) : [];

function saveTasks() {
    // Save current tasks array to localStorage
    localStorage.setItem('todos', JSON.stringify(taskArray));
}

// Create a DOM node for a task object and append it to the list
function createTaskNode(task, position) {
    const listItem = document.createElement('li');

    // Checkbox to toggle completion
    const taskCheckbox = document.createElement('input');
    taskCheckbox.type = 'checkbox';
    taskCheckbox.checked = !!task.completed;

    taskCheckbox.addEventListener("change", () => {
        task.completed = taskCheckbox.checked;

        // Visual feedback: strike-through when completed
        taskText.style.textDecoration = task.completed ? 'line-through' : "";
        saveTasks();
    });

    // Task text
    const taskText = document.createElement("span");
    taskText.textContent = task.text;
    taskText.style.margin = '0 8px';

    if (task.completed) {
        taskText.style.textDecoration = 'line-through';
    }

    // Double-click event to edit task
    taskText.addEventListener("dblclick", () => {
        const updatedText = prompt("Edit todo", task.text);

        if (updatedText !== null) {
            task.text = updatedText.trim();
            taskText.textContent = task.text;
            saveTasks();
        }
    });

    // Delete button
    const removeButton = document.createElement('button');
    removeButton.textContent = "Delete";

    removeButton.addEventListener('click', () => {
        taskArray.splice(position, 1);
        displayTasks();
        saveTasks();
    });

    listItem.appendChild(taskCheckbox);
    listItem.appendChild(taskText);
    listItem.appendChild(removeButton);

    return listItem;
}

// Render the complete task list
function displayTasks() {
    taskList.innerHTML = '';

    taskArray.forEach((task, position) => {
        const taskItem = createTaskNode(task, position);
        taskList.appendChild(taskItem);
    });
}

// Add a new task
function addTask() {
    const enteredText = taskInput.value.trim();

    if (!enteredText) {
        return;
    }

    taskArray.push({
        text: enteredText,
        completed: false
    });

    taskInput.value = '';

    displayTasks();
    saveTasks();
}

// Event listeners
addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Initial render
displayTasks();