function isCorrectTaskName(name) {
  //TODO
  if (name.length > 35) {
    console.warn(`The ${name} too long (${name.length})`);
    showNotification(
      createNotification(
        "error",
        `The name is <b>too long</b> (${name.length} symbols)`,
      ),
    );
    return false;
  } else if (name === "") {
    console.warn(`The task cannot be an empty string`);
    showNotification(
      createNotification("error", `The task cannot be an <b>empty string</b>`),
    );
    return false;
  }
  return true;
}
// ______________________________________

const tasks = [];
let selectedTask = null;
const body = document.querySelector("body");

const inputTask = document.getElementById("addition-tasks__input-task");
const ulTasks = document.getElementById("tasks__list");
const sectionTasks = document.getElementById("section__tasks");

inputTask.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask(inputTask.value.trim());
});

//Adding new task by using post btn
const btnPost = document.getElementById("addition-tasks__btn-post");
btnPost.addEventListener("click", () => addTask(inputTask.value.trim()));

function addTask(name) {
  if (!isCorrectTaskName(name)) return;

  const duplicate = tasks.find((t) => t.name === name.toLowerCase());
  if (duplicate) {
    showNotification(
      createNotification(
        "warning",
        `Tasks <b>already have</b> the task "${duplicate.name}"`,
      ),
    );
    return;
  }
  const newTask = createListItem(name);
  ulTasks.appendChild(newTask);
  tasks.push({ name: name.toLowerCase(), description: "" });
  newTask.click();
  taskContentDescription.focus;
  showNotification(
    createNotification("info", `The task "${name}" successfully <b>added</b>`),
  );
  if (tasks.length > 10) sectionTasks.style.overflowY = "scroll";
}

function createListItem(text) {
  const newTask = document.createElement("li");
  newTask.classList.add("list__item");
  newTask.tabIndex = 0;
  newTask.textContent = text;

  const iconDel = document.createElement("img");
  iconDel.src = "./basket_2.svg";
  iconDel.role = "button";
  iconDel.tabIndex = 0;
  iconDel.classList.add("item__btn-del");

  newTask.appendChild(iconDel);

  attachHandlersToListItem(newTask, iconDel);

  return newTask;
}

function attachHandlersToListItem(task, iconDel) {
  iconDel.addEventListener("click", () => {
    deleteTask(task);
  });
  iconDel.addEventListener("keydown", (e) => {
    if (e.key === "Enter") deleteTask(task);
  });

  task.addEventListener("keydown", (e) => {
    if (e.key === "Enter") selectTask(task.textContent);
    if (e.key === "Delete") deleteTask(task);
    const currentFocusedEl = document.activeElement;
    if (e.key === "ArrowDown") {
      console.log(currentFocusedEl.textContent.toLowerCase());
      const focusedTaskIndex = tasks.findIndex((t) => {
        t.name === currentFocusedEl.textContent.toLowerCase();
      }); //ToDo
      console.log(focusedTaskIndex);
      console.log(tasks[focusedTaskIndex + 1]);
    }
  });
}

function deleteTask(task) {
  if (task.textContent.toLowerCase() === selectedTask.name)
    taskContent.style.display = "none";

  ulTasks.removeChild(task);
  const index = tasks.findIndex(
    ({ name }) => name === task.textContent.toLowerCase(),
  );
  tasks.splice(index, 1);
  console.log(`${task.textContent} successfully deleted`);
  showNotification(
    createNotification(
      "success",
      `The task "${task.textContent}" successfully <b>deleted</b>`,
    ),
  );
  if (tasks.length <= 10) sectionTasks.style.overflowY = "hidden";
}

const taskContent = document.getElementById("control__task-content");
const taskContentName = document.getElementById("task-content__name");
const taskContentDescription = document.getElementById(
  "task-content__description",
);
ulTasks.addEventListener("click", (e) => {
  const isLi = e.target.closest("li");
  const isBtn = e.target.closest("img");
  if (!isLi || isBtn) return;

  selectTask(e.target.textContent);
});

function selectTask(taskName) {
  const previousSelectedTask = { ...selectedTask };
  selectedTask = { ...tasks.find((t) => t.name === taskName.toLowerCase()) };
  if (previousSelectedTask.name === selectedTask.name) return;
  console.log(`Current Selected Task: ${JSON.stringify(selectedTask)}`);
  if (
    selectedTask.name !== previousSelectedTask.name &&
    Object.keys(previousSelectedTask).length !== 0 &&
    !confirmBtn.disabled
  )
    confirmDescription(previousSelectedTask);

  taskContent.style.display = "block";
  taskContentName.textContent = taskName;
  taskContentDescription.value = selectedTask.description;
}

const confirmBtn = document.getElementById("task-content__confirm");

taskContentDescription.addEventListener("input", () => {
  confirmBtn.classList.add("task-content__confirm--active");
  confirmBtn.disabled = false;
});
confirmBtn.addEventListener("click", () => {
  confirmDescription();
});

function confirmDescription(
  task = selectedTask,
  value = taskContentDescription.value,
  name = taskContentName.textContent,
) {
  if (task === null) return;
  task.description = value;
  const targetTask = tasks.find((t) => t.name === task.name);
  if (targetTask) targetTask.description = task.description;
  console.log(task);
  confirmBtn.classList.remove("task-content__confirm--active");
  confirmBtn.disabled = true;
  showNotification(
    createNotification(
      "success",
      `Task description "${name}" has been <b>updated</b> successfully`,
    ),
  );
}

let notifAmount = 0;

function createNotification(type = "info", message = "Please Note") {
  notifAmount++;
  console.log(notifAmount);
  const notif = document.createElement("div");
  notif.setAttribute("class", `notification notification--${type}`);
  notif.innerHTML = `<h2 class="notification__type notification__type--${type}">${type[0].toLocaleUpperCase() + type.slice(1)}</h2>
  <p class="notification__message notification__message--${type}">${message}</p>`;
  return notif;
}

function showNotification(notif) {
  body.append(notif);
  // notif.style.transform = "translateX(-200%)";
  setTimeout(() => {
    notif.style.transform = "translateX(0)";
    // console.info(`New Notification!\n${notif.textContent}`);
    setTimeout(() => {
      notif.style.transform = "translateX(-200%)";
      notif.addEventListener("transitionend", () => {
        notif.remove();
        notifAmount--;
      });
    }, 5000);
  }, 500);
}

const backShadow = document.getElementById("back-shadow");
document.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  backShadow.style.left = x + "px";
  backShadow.style.top = y + "px";
});

addTask("Test");
