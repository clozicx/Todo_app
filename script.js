let todos = [];
let filteredTodos = [];

fetch("https://jsonplaceholder.typicode.com/todos")
    .then(response => response.json())
    .then(data => {
        todos = data.slice(0, 20); 
        filteredTodos = todos;
        displayTodos(filteredTodos);
    });

function displayTodos(list) {
    const table = document.getElementById("todoTable");
    table.innerHTML = "";

    list.forEach(todo => {
        const row = document.createElement("tr");
        row.className = todo.completed ? "completed" : "uncompleted";

        row.innerHTML = `
            <td>${todo.id}</td>
            <td>${todo.title}</td>
            <td>${todo.completed ? "Completed" : "Not Completed"}</td>
            <td>
                <button onclick="toggleStatus(${todo.id})">
                    Change Status
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}

function toggleStatus(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });

    filteredTodos = todos;
    displayTodos(filteredTodos);
}

function showCompleted() {
    filteredTodos = todos.filter(todo => todo.completed);
    displayTodos(filteredTodos);
}

function showUncompleted() {
    filteredTodos = todos.filter(todo => !todo.completed);
    displayTodos(filteredTodos);
}

function showAll() {
    filteredTodos = todos;
    displayTodos(filteredTodos);
}
