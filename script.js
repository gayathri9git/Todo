
// Get HTML Elements

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

// Load tasks from Local Storage

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";

// Save tasks to Local Storage

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Display tasks

function renderTodos() {

    todoList.innerHTML = "";

    let filteredTodos = todos.filter(todo => {

        if (currentFilter === "pending") {
            return !todo.completed;
        }

        if (currentFilter === "completed") {
            return todo.completed;
        }

        return true;
    });

    if (filteredTodos.length === 0) {

        const message = document.createElement("li");

        message.className = "empty-message";
        message.textContent = "No tasks found.";

        todoList.appendChild(message);
    }

    filteredTodos.forEach(todo => {

        const li = document.createElement("li");

        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        // Task Content

        const content = document.createElement("div");
        content.className = "todo-content";

        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {

            toggleTodo(todo.id);

        });

        // Task Text

        const span = document.createElement("span");

        span.className = "todo-text";
        span.textContent = todo.text;

        content.appendChild(checkbox);
        content.appendChild(span);

        // Action Buttons

        const actions = document.createElement("div");

        actions.className = "todo-actions";

        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {

            editTodo(todo.id);

        });

        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {

            deleteTodo(todo.id);

        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        // Add elements to list item

        li.appendChild(content);
        li.appendChild(actions);

        todoList.appendChild(li);

    });

    updateTaskCount();

}

// Add Task

todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTodo = {

        id: Date.now(),

        text: taskText,

        completed: false

    };

    todos.push(newTodo);

    saveTodos();

    renderTodos();

    todoInput.value = "";

});

// Toggle Task Completion

function toggleTodo(id) {

    todos = todos.map(todo => {

        if (todo.id === id) {

            return {
                ...todo,
                completed: !todo.completed
            };

        }

        return todo;

    });

    saveTodos();

    renderTodos();

}

// Edit Task

function editTodo(id) {

    const todo = todos.find(todo => todo.id === id);

    const updatedText = prompt("Edit your task:", todo.text);

    if (updatedText === null) {
        return;
    }

    if (updatedText.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    todos = todos.map(item => {

        if (item.id === id) {

            return {
                ...item,
                text: updatedText.trim()
            };

        }

        return item;

    });

    saveTodos();

    renderTodos();

}

// Delete Task

function deleteTodo(id) {

    todos = todos.filter(todo => todo.id !== id);

    saveTodos();

    renderTodos();

}

// Update Task Count

function updateTaskCount() {

    const remainingTasks = todos.filter(todo => !todo.completed).length;

    taskCount.textContent =
        `${remainingTasks} tasks remaining`;

}

// Filter Tasks

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTodos();

    });

});

// Clear Completed Tasks

clearCompletedBtn.addEventListener("click", () => {

    todos = todos.filter(todo => !todo.completed);

    saveTodos();

    renderTodos();

});

// Initial Rendering

renderTodos();
