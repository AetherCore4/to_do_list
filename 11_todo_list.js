const todolist = [];

display_todo();
function display_todo() {
    let todolistHTML = '';

    for (let i = 0; i < todolist.length; i++) {
        const todoObject = todolist[i];
        // const name = todoObject.name;
        // const dueDate = todoObject.dueDate;
        const {name, dueDate} = todoObject;
        const html = `
            <div class="name-display">${name}</div>
            <div class="duedate-display">${dueDate}</div> 
            <button class="deletebtn" onclick="
                todolist.splice(${i}, 1);
                display_todo();
            ">
                Delete
            </button>
        `;
        todolistHTML += html;
    }

    document.querySelector('.js-todolist').innerHTML = todolistHTML
}

function addtodo() {
    const inputElem = document.querySelector('.js-name-input');
    const dueDateinputElem = document.querySelector('.js-due-date-input');
    const name = inputElem.value;
    const dueDate = dueDateinputElem.value;

    todolist.push({name, dueDate});
    inputElem.value = '';
    dueDateinputElem.value = '';
    display_todo();
}