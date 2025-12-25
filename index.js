let inputText = document.querySelector('#input-task');
let createTaskButton = document.querySelector('.create-button');
let textError = document.querySelector('.text-error');
let resultBlock = document.querySelector('.todo-result');
let textBlock = document.querySelector('.text-block');
let editBlock = document.querySelector('.edit-block');
let cancelButton = document.querySelector('.cancel-button');
let saveButton = document.querySelector('.save-button');
let editInput = document.querySelector('#edit-input');

let taskName;
let taskId = 0;
createTaskButton.onclick = function() {
    taskName = inputText.value;
    if(taskName == '') {
        textError.classList.remove('disable');
        textError.classList.add('enable');
    }
    else {
        textError.classList.remove('enable');
        textError.classList.add('disable');
        resultBlock.classList.remove('disable');
        taskId++;
        createTask(taskName, taskId);
    }
}

function createTask(name, id) {
    let taskBlock = document.createElement('div');
    let taskName = document.createElement('h3');
    let buttonBlock = document.createElement('div');
    let editButton = document.createElement('button');
    let deleteButton = document.createElement('button');
    editButton.classList.add('edit-button');
    deleteButton.classList.add('delete-button');
    editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';
    editButton.onclick = function() {
        openEditBlock(name, id);
    }
    deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
    buttonBlock.classList.add('task-button');
    taskName.classList.add('task-name');
    taskBlock.classList.add('task-block');
    taskBlock.id = id;
    textBlock.classList.remove('enable');
    textBlock.classList.add('disable');
    resultBlock.appendChild(taskBlock);
    taskBlock.appendChild(taskName);
    taskBlock.appendChild(buttonBlock);
    buttonBlock.appendChild(editButton);
    buttonBlock.appendChild(deleteButton);
    taskName.innerText = name;
    deleteButton.onclick = function(e) {
        for(el in resultBlock) {
            resultBlock.removeChild(e.target.parentElement.parentElement);
            if(resultBlock.children.length == 0) {
                textBlock.classList.remove('disable');
                textBlock.classList.add('enable');
            }
        }
    }
}

function openEditBlock(name, id) {
    editBlock.classList.remove('disable');
    cancelButton.onclick = function() {
        editBlock.classList.add('disable');
    }
    saveButton.onclick = function() {
        let newName = editInput.value;
        for(let el = 0; el < resultBlock.children.length; el++) {
            resultBlock.children.item(el).children.item(0).innerText = newName;
            editBlock.classList.add('disable');
        }
    }
}