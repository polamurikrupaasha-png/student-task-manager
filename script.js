function addTask() {

    let task = document.getElementById("task").value;

    if(task === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.onclick = function() {
        li.classList.toggle("completed");
    };

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(completeBtn);
    li.appendChild(delBtn);

    document.getElementById("taskList").appendChild(li);

    document.getElementById("task").value = "";
}
