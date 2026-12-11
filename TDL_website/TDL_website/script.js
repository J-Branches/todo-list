document.querySelectorAll("nav ul li").forEach((item) => {
    item.addEventListener("click", function () {
        document.querySelectorAll("nav ul li").forEach((el) => el.classList.remove("active"));
        this.classList.add("active");
    });
});
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("addTaskBtn").addEventListener("click", addTask);

    document.getElementById("taskInput").addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });
});
function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText !== "") {
        let li = createTaskElement(taskText);
        document.getElementById("activeTasks").appendChild(li);
        saveTasks();  // Save after adding
        input.value = "";
    }

}

function createTaskElement(taskText) {
    let li = document.createElement("li");
    let taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;
    li.appendChild(taskSpan);

    let buttonContainer = document.createElement("div");
    buttonContainer.classList.add("button-container");

    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Completed";
    completeBtn.classList.add("complete-btn");
    completeBtn.onclick = function () {
        li.classList.add("completed");
        document.getElementById("completedTasks").appendChild(li);
            completeBtn.style.display = "none"; 
            undoBtn.style.display = "inline-block"; 
            editBtn.style.display = "none"; 
        saveTasks();
    };

    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.onclick = function () {
        li.classList.add("removed");
        document.getElementById("removedTasks").appendChild(li);
            completeBtn.style.display = "none";
            removeBtn.style.display = "none";
            editBtn.style.display = "none";
            undoBtn.style.display = "none";
            deleteBtn.style.display = "inline-block";
        saveTasks();
    };

    let undoBtn = document.createElement("button");
    undoBtn.textContent = "Undo";
    undoBtn.classList.add("undo-btn");
    undoBtn.style.display = "none";
    undoBtn.onclick = function () {
        li.classList.remove("completed");
        document.getElementById("activeTasks").appendChild(li);
            undoBtn.style.display = "none";
            completeBtn.style.display = "inline-block";
            editBtn.style.display = "inline-block";
        saveTasks();
    };

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = function () {
        let input = document.createElement("input");
        input.type = "text";
        input.value = taskSpan.textContent;
        li.insertBefore(input, taskSpan);
        li.removeChild(taskSpan);
        input.focus();

        doneBtn.inputField = input;

        input.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                doneBtn.click();
            }
            
        });

        input.addEventListener("blur", function () {
            doneBtn.click();
        });
            completeBtn.style.display = "none";
            editBtn.style.display = "none";
            removeBtn.style.display = "none";
            doneBtn.style.display = "inline-block";
    };

    let doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";  
        doneBtn.style.display = "none";
        
        doneBtn.onclick = function () {
            let input = doneBtn.inputField; 
            if (input) {
                updateTaskText(input, li, taskSpan);
            }
            completeBtn.style.display = "inline-block";
            editBtn.style.display = "inline-block";
            removeBtn.style.display = "inline-block";
            doneBtn.style.display = "none";
        };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.style.display = "none";
    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
    };

    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(undoBtn);
    buttonContainer.appendChild(editBtn);
    buttonContainer.appendChild(doneBtn);
    buttonContainer.appendChild(deleteBtn);
    buttonContainer.appendChild(removeBtn);

    li.appendChild(buttonContainer);
    
    return li;
}

function updateTaskText(input, li, taskSpan) {
            let newText = input.value.trim();
            if (newText !== "") {
                taskSpan.textContent = newText; 
            } else {
                taskSpan.textContent = "Unnamed Task"; 
            }
            li.insertBefore(taskSpan, input);
            li.removeChild(input); 
        }
        
function showSection(sectionId) {
    document.getElementById("activeTasksSection").style.display = "none";
    document.getElementById("completedTasksSection").style.display = "none";
    document.getElementById("removedTasksSection").style.display = "none";

    document.getElementById(sectionId + "Section").style.display = "block";
}

function saveTasks() {
    let tasks = [];
    document.querySelectorAll("#activeTasks li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            status: "active"
        });
    });
    document.querySelectorAll("#completedTasks li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            status: "completed"
        });
    });
    document.querySelectorAll("#removedTasks li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            status: "removed"
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        let li = createTaskElement(task.text);

        if (task.status === "active") {
            document.getElementById("activeTasks").appendChild(li);
        } else if (task.status === "completed") {
            li.classList.add("completed");
            li.querySelector(".complete-btn").style.display = "none";
            li.querySelector(".undo-btn").style.display = "inline-block";
            li.querySelector(".edit-btn").style.display = "none";
            document.getElementById("completedTasks").appendChild(li);
        } else if (task.status === "removed") {
            li.classList.add("removed");
            li.querySelector(".remove-btn").style.display = "none";
            li.querySelector(".complete-btn").style.display = "none";
            li.querySelector(".edit-btn").style.display = "none";
            li.querySelector(".delete-btn").style.display = "inline-block";
            document.getElementById("removedTasks").appendChild(li);
        }
    });
}
document.addEventListener("DOMContentLoaded", loadTasks);