const todoForm = document.querySelector("#todo-form")
const todoInput = document.querySelector("#todo-input")
const todoList = document.querySelector("#todo-list")
const formBtn = document.querySelector("#form-btn")
const taskCount = document.querySelector("#task-count")
const completeCount = document.querySelector("#complete-count")
const cancelBtn = document.querySelector("#cancel-btn")


let todos = JSON.parse(localStorage.getItem("todos")) || [];

let editTodoId = null //Flag

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const todoValue = todoInput.value.trim();

    if (!todoValue) {
        return
    }

    if (editTodoId) {
        console.log(editTodoId);
        todos = todos.map((todo) => {
            if (todo.id === Number(editTodoId)) {
                return { ...todo, text: todoValue }
            }
            return todo;
        })

        localStorage.setItem("todos" , JSON.stringify(todos))
        renderTodo()

    } else {
        //adding part
        newTodo = {
            id: Date.now(),
            text: todoValue,
            isCompleted: false
        }
        todos.push(newTodo)// this for saving todo 
        localStorage.setItem("todos" , JSON.stringify(todos))
        addTodo(newTodo)
    }
    console.log(todos);
    todoInput.value = ""
    cancelEdit()
})

function renderTodo() {
    todoList.innerHTML = ""
    todos.forEach(function (todo) {
        addTodo(todo);
    })
    taskCount.textContent = `TASKS (${todos.length})`
}

renderTodo()

function addTodo(todo) {
    const li = document.createElement("li")// <li> <li>
    li.className = `flex gap-2 border border-slate-300 p-4 rounded-xl`
    li.dataset.id = todo.id
    li.innerHTML =
        `
        <input data-action="toogle" type="checkbox" ${todo.isCompleted === true ? 'checked' : ''}>
        <p class="flex-1 ${todo.isCompleted ? 'line-through text-red-400' : ''}">${todo.text}</p>
        <div class="flex gap-2">
            <button data-action="edit" class="px-2.5 py-1 text-xs font-medium text-amber-500 bg-amber-50 hover:bg-amber-100 rounded  transition-colors cursor-pointer" data-id=${todo.id}>Edit</button>
            <button class="px-2.5 py-1 text-xs font-medium text-rose-500 bg-rose-50 hover:bg-rose-100 rounded transition-colors cursor-pointer" data-action="delete" data-id=${todo.id}>Delete</button>
        </div>
    `
    todoList.append(li) // li in--> ul
    taskCount.textContent = `TASKS (${todos.length})`
    completeCount.textContent = `COMPLETED (${todos.filter((todo) => todo.isCompleted).length})`
}

todoList.addEventListener('click', (e) => {
    let li = e.target.closest('li')
    let action = e.target?.dataset?.action
    let id = li?.dataset?.id
    // let checkbox = e.target.closest("input[type='checkbox']")
    
    // edit wala part
    if (action === "edit") {
        startEdit(id)
    }

    // delete wala part
    if (action == "delete") {
        deleteTodo(e, id)
    }

    if (action === "toogle") {
        todos = todos.map((todo) => {
            if (todo.id === Number(id)) {
                return { ...todo, isCompleted: !todo.isCompleted }
            }
            return todo
        })
        localStorage.setItem("todos" , JSON.stringify(todos))
        renderTodo()
    }
})

function deleteTodo(e, id) {
    e.target.closest('li').remove()

    todos = todos.filter((todo) => {
        if (todo.id !== Number(id)) {
            return todo
        }
    })
    localStorage.setItem("todos" , JSON.stringify(todos))
    renderTodo()
    cancelEdit()
}

function startEdit(id) {
    editTodoId = id

    let currentTodo = todos.find((todo) => {
        if (todo.id === Number(id)) {
            return todo
        }
    })
    todoInput.value = currentTodo.text;
    todoInput.focus()
    formBtn.textContent = "Update";
    formBtn.className = `px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors cursor-pointer`
    cancelBtn.classList.remove("hidden")
}

cancelBtn.addEventListener( 'click',(e) =>{
    e.stopPropagation()
    cancelEdit()
})

function cancelEdit(){ 
    editTodoId = null 
    todoInput.value = ""
    formBtn.textContent = "Add"
    formBtn.className = "px-5 py-2 bg-indigo-600 text-white font-medium rounded-lg transition-colors cursor-pointer"
    cancelBtn.classList.add("hidden")
}