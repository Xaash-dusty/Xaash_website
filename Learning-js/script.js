const body = document.querySelector("body");

// Находим элементы в DOM
const counterBtn = document.querySelector(".counter-btn");
const disableCounterBtn = document.querySelector(".disable-counter-btn");

// Состояние приложения
let counter = 0;
let isCounterActive = true; // Флаг: работает ли счетчик сейчас

// Обработчики событий счетчика
function handleCounterIncrement() {
  counter++;
  console.log(`Count №${counter}`);
}

function handleCounterReset() {
  counter = 0;
  console.log("Counter reset");
}

// Функция для управления слушателями (включение/выключение)
function toggleCounterListeners(shouldActivate) {
  if (shouldActivate) {
    counterBtn.addEventListener("mouseover", handleCounterIncrement);
    counterBtn.addEventListener("click", handleCounterReset);
  } else {
    counterBtn.removeEventListener("mouseover", handleCounterIncrement);
    counterBtn.removeEventListener("click", handleCounterReset);
  }
}

// Инициализация: сразу включаем слушатели для счетчика
toggleCounterListeners(isCounterActive);

// Обработчик для кнопки блокировки/разблокировки
disableCounterBtn.addEventListener("click", () => {
  // Меняем состояние на противоположное
  isCounterActive = !isCounterActive;

  // Включаем или выключаем слушатели на основе нового состояния
  toggleCounterListeners(isCounterActive);

  // Меняем текст на кнопке для удобства пользователя
  disableCounterBtn.textContent = isCounterActive
    ? "Disable counter"
    : "Enable counter";
});

const lists = document.querySelectorAll(".list-item");
// console.log(lists.length);  //3
lists[0].innerHTML = "<strong>Strong text</strong>";

const img = document.createElement("img");
img.src =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTE3oBdFGXlZBdIyXzVAaiCqeEUGsXOwyDOcDlqLJHxw&s";
img.alt = "Alternative text";
img.classList.add("hide");
const imgContainer = document.getElementById("img-container");
imgContainer.appendChild(img);
let isHiddenImage = true;
const viewImageBtn = document.querySelector(".view-image-btn");
viewImageBtn.addEventListener("click", () => {
  img.classList.toggle("hide");
  isHiddenImage = !isHiddenImage;
  viewImageBtn.textContent = isHiddenImage ? "Show image" : "Hide image";
});
// console.log(lists[lists.length - 1].textContent)

const paragraphs = document.getElementById("par-div");
const threeParagraph = document.querySelector("#par-div :nth-child(3)");
paragraphs.removeChild(threeParagraph);
paragraphs.addEventListener("click", (e) => {
  setTimeout(() => {
    e.target.style.background = "initial";
    e.target.style.color = "initial";
  }, 2000);
  e.target.style.background = "rgb(30 50 90)";
  e.target.style.color = "rgb(220 220 220)";
});
// console.log(threeParagraph);

// console.log(navigator.language, window.location)
imgContainer.setAttribute("class", "random-class");

const input = document.querySelector("input:first-of-type");
input.addEventListener("input", () => console.log(input.value));

const toggleThemeBtn = document.querySelector(".theme-btn");
function toggleThemeOnClick() {
  body.classList.toggle("dark-theme");
}
toggleThemeBtn.addEventListener("click", toggleThemeOnClick);
toggleThemeOnClick();

const dialogBox = document.querySelector(".test-modal");
const showDialogBoxBtn = document.querySelector(".show-modal-btn");
showDialogBoxBtn.addEventListener("click", () => dialogBox.showModal());
const closeDialogBoxBtn = document.querySelector(".close-dialog-box-btn");
closeDialogBoxBtn.addEventListener("click", () => dialogBox.close());
console.log;

const select = document.querySelector("select:first-of-type");
select.addEventListener("change", (e) => {
  console.log(e.target.value);
});

const textareaInput = document.getElementById("text-input");
const textareaCount = document.getElementById("char-count");
// console.log(textareaCount, textareaInput);
textareaInput.addEventListener("input", (e) => {
  // console.log(e.target.value);
  textareaInput.value = textareaInput.value.slice(0, 50);
  let charCount = textareaInput.value.length;
  textareaCount.textContent = `Character Count: ${charCount}/50`;
  textareaCount.style.color = charCount >= 50 ? "red" : "initial";
});
