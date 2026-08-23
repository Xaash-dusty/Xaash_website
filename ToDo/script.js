function createListItem(text) {
  const newTask = document.createElement("li");
  newTask.classList.add("list__item");
  newTask.textContent = text;

  const iconDel = document.createElement("img");
  iconDel.src = "./basket_2.svg";
  iconDel.role = "button";
  iconDel.classList.add("item__btn-del");

  newTask.appendChild(iconDel);

  iconDel.addEventListener("click", () => {
    deleteTask(newTask);
  });

  return newTask;
}

function addTask() {
  const name = inputTask.value.trim();
  if (!isCorrectTaskName(name)) return;

  if (tasks.find((t) => t.name === name.toLowerCase())) {
    console.warn(`Tasks already have the ${name.toLowerCase()}!`);
    return;
  }
  const newTask = createListItem(name);
  ulTasks.appendChild(newTask);
  tasks.push({ name: name.toLowerCase(), description: "" });
  newTask.click();
  taskContentDescription.focus;
  renderNotification("info", `The task "${name}" successfully added`);
  if (tasks.length > 10) sectionTasks.style.overflowY = "scroll";
}

function deleteTask(task) {
  if (task.textContent.toLowerCase() === selectedTask.name)
    taskContent.style.display = "none";

  ulTasks.removeChild(task);
  const index = tasks.findIndex(
    ({ name }) => name === task.textContent.toLowerCase(),
  );
  tasks.splice(index, 1);
  console.log(task.textContent);
  tasks.forEach((t) => console.log(t));
  if (tasks.length <= 10) sectionTasks.style.overflowY = "hidden";
}

function selectTask(e) {
  const isLi = e.target.closest("li");
  const isBtn = e.target.closest("img");
  if (!isLi || isBtn) return;

  confirmDescription();
  // const previusSelectedTask = selectedTask;
  selectedTask = tasks.find(
    (t) => t.name === e.target.textContent.toLowerCase(),
  );
  console.log(selectedTask);
  // if (sectionTasks === previusSelectedTask)

  taskContent.style.display = "block";
  taskContentName.textContent = e.target.textContent;
  taskContentDescription.value = selectedTask.description;
}

function confirmDescription(
  value = taskContentDescription.value,
  name = taskContentName.textContent,
) {
  if (selectedTask === null) return;
  selectedTask.description = value;
  confirmBtn.classList.remove("task-content__confirm--active");
  renderNotification(
    "success",
    `Task description "${name}" has been updated successfully`,
  );
}

function isCorrectTaskName(name) {
  //TODO
  if (name === "" || name.length > 35) {
    console.warn(`-${name}-`);
    return false;
  }
  return true;
}

function renderNotification(type = "info", message = "Please Note") {
  notification.className = "";
  const feature = `notification--${type}`;
  notification.classList.add(feature);
  notificationType.textContent = type[0].toLocaleUpperCase() + type.slice(1);
  notificationMessage.textContent = message;

  notification.style.transform = "translateX(0)";
  setTimeout(() => {
    notification.style.transform = "translateX(-200%)";
  }, 5000);
}
// ______________________________________

const tasks = [];
let selectedTask = null;
const notification = document.getElementById("notification");
const notificationType = document.getElementById("notification__type");
const notificationMessage = document.getElementById("notification__message");

//Adding new task with key 'Enter'
const inputTask = document.getElementById("addition-tasks__input-task");
const ulTasks = document.getElementById("tasks__list");
const sectionTasks = document.getElementById("section__tasks");

inputTask.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

//Adding new task with post btn
const btnPost = document.getElementById("addition-tasks__btn-post");
btnPost.addEventListener("click", addTask);

const taskContent = document.getElementById("control__task-content");
const taskContentName = document.getElementById("task-content__name");
const taskContentDescription = document.getElementById(
  "task-content__description",
);
ulTasks.addEventListener("click", (e) => {
  selectTask(e);
});

const confirmBtn = document.getElementById("task-content__confirm");

taskContentDescription.addEventListener("input", () => {
  confirmBtn.classList.add("task-content__confirm--active");
});
confirmBtn.addEventListener("click", () => {
  confirmDescription();
});

addTask();
