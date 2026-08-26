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
function activateOnEnter(elem, callback) {
  elem.addEventListener("keydown", (e) => {
    if (e.key === "Enter") callback(e);
  });
}
// ______________________________________

const tasks = [];
const tasksInTrash = [];
let selectedTask = null;
const body = document.querySelector("body");

const inputTask = document.getElementById("addition-tasks__input-task");
const ulTasks = document.getElementById("tasks__list");
const sectionTasks = document.getElementById("section__tasks");

activateOnEnter(inputTask, () => addTask(inputTask.value.trim()));

//Adding new task by using post btn
const btnPost = document.getElementById("addition-tasks__btn-post");
btnPost.addEventListener("click", () => addTask(inputTask.value.trim()));

function addTask(taskName) {
  if (!isCorrectTaskName(taskName)) return;
  const duplicate = tasks.find((t) => t.name === taskName.toLowerCase());
  if (duplicate) {
    showNotification(
      createNotification(
        "warning",
        `Tasks <b>already have</b> the task "${duplicate.name}"`,
      ),
    );
    return;
  }
  const newTask = createListItem(taskName);
  ulTasks.appendChild(newTask);
  tasks.push({ name: taskName.toLowerCase(), description: "" });
  selectTask(newTask.textContent)
  taskContentDescription.focus;
  showNotification(
    createNotification("info", `The task "${taskName}" successfully <b>added</b>`),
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
  //ToDo (more extensivly )
  iconDel.addEventListener("click", () => {
    deleteTask(task);
  });
  activateOnEnter(iconDel, () => deleteTask(task));

  activateOnEnter(task, (e) => {
    const isLi = e.target.closest("li");
    const isBtn = e.target.closest("img");
    if (!isLi || isBtn) return;

    selectTask(task.textContent);
  });
  task.addEventListener("keydown", (e) => {
    if (e.key === "Delete") deleteTask(task);
    const currentFocusedEl = document.activeElement;
  });
}

function deleteTask(taskEl) {
  if (taskEl.textContent.toLowerCase() === selectedTask.name)
    taskContent.style.display = "none";

  ulTasks.removeChild(taskEl);
  const index = tasks.findIndex(
    ({ name }) => name === taskEl.textContent.toLowerCase(),
  );
  tasks.splice(index, 1);

  tasksInTrash.push({ ...tasks[index] });

  const taskToTrash = createTaskToTrash(taskEl);
  restoreTrashList.append(taskToTrash);

  console.log(`${taskEl.textContent} successfully deleted`);
  showNotification(
    createNotification(
      "success",
      `The taskEl "${taskEl.textContent}" successfully <b>deleted</b>`,
    ),
  );
  if (tasks.length <= 10) sectionTasks.style.overflowY = "hidden";
}

function createTaskToTrash(taskEl) {
  const taskToTrash = document.createElement("li");
  taskToTrash.classList.add("restore-trash__item");
  taskToTrash.textContent = taskEl.textContent;
  const restoreIcon = document.createElement("img");
  restoreIcon.src = "./restore_icon.svg";
  restoreIcon.alt = "Restore task";
  const completelyRemove = document.createElement('img');
  completelyRemove.src = './full_delete.svg';
  completelyRemove.alt = 'Completely remove';
  taskToTrash.append(restoreIcon, completelyRemove);

  restoreIcon.addEventListener("click", () => restoreTask(taskToTrash));
  activateOnEnter(restoreIcon, () => restoreTask(taskToTrash));

  completelyRemove.addEventListener("click", () =>
    completelyRemoveHandler(taskToTrash),
  );
  activateOnEnter(completelyRemove, () => completelyRemoveHandler(taskToTrash));

  return taskToTrash;
}

function completelyRemoveHandler(taskEl) {
  const index = tasksInTrash.findIndex(
    ({ name }) => name === taskEl.textContent.toLowerCase(),
  );
  console.log(tasksInTrash, taskEl)
  tasksInTrash.splice(index, 1);
  taskEl.remove();
}

function restoreTask(taskEl) {
  const index = tasksInTrash.findIndex(
    ({ name }) => name === taskEl.textContent.toLowerCase(),
  );
  addTask(taskEl.textContent);
  selectTask(taskEl.textContent, true)
  tasksInTrash.splice(index, 1);
  restoreTrashList.removeChild(taskEl);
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

function selectTask(taskName, isInTrash = false) {
  const previousSelectedTask = { ...selectedTask };
  selectedTask = { ...tasks.find((t) => t.name === taskName.toLowerCase()) };
  if (previousSelectedTask.name === selectedTask.name && !isInTrash) return;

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

const currentNotifs = [];

function createNotification(type = "info", message = "Please Note") {
  const notif = document.createElement("div");
  notif.setAttribute("class", `notification notification--${type}`);
  notif.innerHTML = `<h2 class="notification__type notification__type--${type}">${type[0].toLocaleUpperCase() + type.slice(1)}</h2>
  <p class="notification__message notification__message--${type}">${message}</p>`;
  return notif;
}

function showNotification(notif) {
  body.append(notif);
  // notif.style.transform = "translateX(-110%)";
  setTimeout(() => {
    currentNotifs.push(notif);
    if (currentNotifs.length > 5) {
      currentNotifs[0].remove();
      currentNotifs.splice(0, 1);
    }
    currentNotifs.forEach((not, index) => {
      not.style.transform = `translateY(${5 * (currentNotifs.length - index - 1)}em)`;
    });
    setTimeout(() => {
      notif.style.transform += "translateX(-110%)";

      notif.addEventListener("transitionend", () => {
        currentNotifs.pop();

        currentNotifs.forEach((not, index) => {
          not.style.transform = `translateY(${5 * (currentNotifs.length - index - 1)}em)`;
        });

        notif.remove();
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

const restoreTrashContainer = document.getElementById("restore-trash");
const restoreTrashIcon = document.getElementById("restore-trash__icon");
const restoreTrashList = document.getElementById("restore-trash__list");

function restoreTrashListDisplay(list) {
  list.style.display = list.style.display === "block" ? "none" : "block";
}

activateOnEnter(restoreTrashIcon, () =>
  restoreTrashListDisplay(restoreTrashList),
);
restoreTrashIcon.addEventListener("click", () =>
  restoreTrashListDisplay(restoreTrashList),
);

addTask("Test");
