let taskList = document.querySelector("#tasks");
let taskInput = document.querySelector("#newTask");
let addTaskBtn = document.querySelector("#addBtn");
let deleteBtns = document.querySelectorAll(".delete");

addTaskBtn.addEventListener("click", function () {
  if (taskInput.value == "") return;

  let task = document.createElement("li");
  let deltBtn = document.createElement("button");
  let editBtn = document.createElement("button");
  let taskSpan = document.createElement("span");
  let check = document.createElement("input");

  check.type = "checkbox";

  taskSpan.innerText = taskInput.value.trim();
  deltBtn.innerText = "delete";
  editBtn.innerText = "Edit";

  task.classList.add("task");
  deltBtn.classList.add("delete", "btn");
  editBtn.classList.add("edit", "btn");
  check.classList.add("check");

  taskList.append(task);
  task.append(taskSpan, deltBtn, editBtn, check);
  taskInput.value = "";

  deltBtn.addEventListener("click", function () {
    this.parentElement.remove();
  });

  editBtn.addEventListener("click", function () {
    taskSpan.innerText = prompt("Now re-enter the complete task ");
  });

  check.addEventListener("click", function () {
    if ((check = this.checked)) {
      this.parentElement.classList.add("completed");
    } else {
      this.parentElement.classList.remove("completed");
    }
  });
});
