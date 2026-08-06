// GAME "Open Box"

function openBox(box) {
  // Базовый случай: если в функцию залетела сама строка "key"
  if (box === "key") {
    return `Key was found!`;
  }

  // Если это коробка (массив), перебираем её содержимое
  if (Array.isArray(box)) {
    for (let i = 0; i < box.length; i++) {
      const item = box[i];
      console.log(`Opening box...`, item);

      // Рекурсивный вызов
      const result = openBox(item); 
      
      // Если на глубине ключ БЫЛ НАЙДЕН, передаем этот результат наверх
      if (result) return result; 
    }
  }
}

const bigBox = [[[]], [], [[[]]], ["key"], [[]]];
console.log(openBox(bigBox)); // Выведет: "Key was found!"

