let input = document.getElementById("taskInput");
let addButton = document.getElementById("addTaskButton");
let taskTemplate = document.getElementById("taskTemplate");
let deleteButton = document.getElementById("delete");
let todolist = [];

addButton.addEventListener("click", function() {
    let taskText = input.value.trim();
    if (taskText !== "") {
        let newTask = taskTemplate.appendChild(document.createElement("input"));
        newTask.type = "checkbox";
        newTask.id = "taskCheckbox" + Math.random();
        let label = document.createElement("label");
        label.textContent = taskText;
        label.htmlFor = newTask.id;
        newTask.parentNode.appendChild(label);
        let br = document.createElement("br");
        newTask.parentNode.appendChild(br);
        todolist.push({taskText: taskText});
        input.value = "";
        saveData();
        deleteButton.addEventListener("click", function() {
            if (newTask.checked) {
                taskTemplate.removeChild(newTask);
                taskTemplate.removeChild(label);
                taskTemplate.removeChild(br);
                todolist = todolist.filter(t => t.taskText !== item.taskText);
                saveData();
            }});
    }
});

function saveData() {
    localStorage.setItem("todolist", JSON.stringify(todolist));
}

function loadData() {
    let data = localStorage.getItem("todolist");
    if (data) {
        todolist = JSON.parse(data);
        todolist.forEach(item => {
            let newTask = taskTemplate.appendChild(document.createElement("input"));
            newTask.type = "checkbox";
            newTask.id = "taskCheckbox" + Math.random();
            let label = document.createElement("label");
            label.textContent = item.taskText;
            label.htmlFor = newTask.id;
            newTask.parentNode.appendChild(label);
            let br = document.createElement("br");
            newTask.parentNode.appendChild(br);
            deleteButton.addEventListener("click", function() {
                if(newTask.checked) {
                    taskTemplate.removeChild(newTask);
                    taskTemplate.removeChild(label);
                    taskTemplate.removeChild(br);
                    todolist = todolist.filter(t => t.taskText !== item.taskText);
                    saveData();
                }
            });
        });
    }
}
window.onload = loadData;