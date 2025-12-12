// Select DOM elements
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoBody = document.getElementById("todo-body");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterSelect = document.getElementById("filter-todo");
const emptyMessage = document.getElementById("empty-message");

let todos = []; // Array to store our tasks

// 1. Function to create a unique ID
const generateId = () => Math.random().toString(36).substring(2, 9);

// 2. Add Todo Function
addBtn.addEventListener("click", () => {
    const task = taskInput.value.trim();
    const date = dateInput.value;

    // VALIDATION: Check if inputs are empty
    if (task === "" || date === "") {
        alert("Please enter both a task and a due date!");
        return;
    }

    const todo = {
        id: generateId(),
        task: task,
        date: date,
        completed: false, // Default status is pending
    };

    todos.push(todo);
    saveToLocalStorage(); // Optional: Save to storage
    renderTodos();
    
    // Clear inputs
    taskInput.value = "";
    dateInput.value = "";
});

// 3. Render (Display) Todos Function
const renderTodos = () => {
    todoBody.innerHTML = ""; // Clear current list
    
    // Get current filter value
    const filter = filterSelect.value;

    // Filter the list based on selection
    const filteredTodos = todos.filter(todo => {
        if (filter === "completed") return todo.completed;
        if (filter === "pending") return !todo.completed;
        return true; // "all"
    });

    // Show/Hide "No task found" message
    if (filteredTodos.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    // Loop through filtered todos and create HTML
    filteredTodos.forEach(todo => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${todo.completed ? `<s>${todo.task}</s>` : todo.task}</td>
            <td>${todo.date}</td>
            <td>
                <span class="status-badge ${todo.completed ? 'status-completed' : 'status-pending'}">
                    ${todo.completed ? 'Completed' : 'Pending'}
                </span>
            </td>
            <td>
                <button class="btn-success" onclick="toggleStatus('${todo.id}')">
                    <i class="fa fa-check"></i> ✓
                </button>
                <button class="btn-delete" onclick="deleteTodo('${todo.id}')">
                    <i class="fa fa-trash"></i> ✕
                </button>
            </td>
        `;
        todoBody.appendChild(row);
    });
};

// 4. Delete Individual Todo
window.deleteTodo = (id) => {
    todos = todos.filter(todo => todo.id !== id);
    saveToLocalStorage();
    renderTodos();
};

// 5. Toggle Complete Status
window.toggleStatus = (id) => {
    const todo = todos.find(todo => todo.id === id);
    if (todo) {
        todo.completed = !todo.completed;
    }
    saveToLocalStorage();
    renderTodos();
};

// 6. Delete All Todos
deleteAllBtn.addEventListener("click", () => {
    if(confirm("Are you sure you want to delete all tasks?")) {
        todos = [];
        saveToLocalStorage();
        renderTodos();
    }
});

// 7. Filter Event Listener
filterSelect.addEventListener("change", renderTodos);

// 8. Local Storage (Optional but good for User Experience)
const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
};

const loadFromLocalStorage = () => {
    const data = localStorage.getItem("todos");
    if (data) {
        todos = JSON.parse(data);
        renderTodos();
    }
};

// Initialize app
loadFromLocalStorage();