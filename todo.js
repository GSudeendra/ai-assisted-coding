//todo app with add , remove and list functions
const todoList = [];
function addTodo(todo) {
    todoList.push(todo);
    console.log(`Added: ${todo}`);
}

function removeTodo(index) {
    if (index >= 0 && index < todoList.length) {
        const removed = todoList.splice(index, 1);
        console.log(`Removed: ${removed[0]}`);
    } else {
        console.log('Invalid index');
    }
}

function listTodos() {
    console.log('Todo List:');
    todoList.forEach((todo, index) => {
        console.log(`${index}: ${todo}`);
    });
}

// Example usage:
addTodo('Buy groceries');
addTodo('Walk the dog');
listTodos();
removeTodo(0);
listTodos();