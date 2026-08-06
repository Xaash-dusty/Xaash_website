// GAME "Binary Search"

function searchTheNumber(arr, item) {
    // Работаем строго с ИНДЕКСАМИ массива
    let min = 0;
    let max = arr.length - 1;
  
    while (min <= max) {
      // Находим средний ИНДЕКС и округляем его до целого числа
      let midIndex = Math.floor((min + max) / 2);
      // Берем само ЗНАЧЕНИЕ из массива по этому индексу
      let guess = arr[midIndex];
  
      if (guess === item) {
        console.log(`Right! ${guess}`);
        return midIndex; // Возвращаем индекс найденного элемента
      } 
      
      if (guess < item) {
          console.log(`Guess was ${guess}. Target is More`);
          min = midIndex + 1; // Сдвигаем левую границу (исключаем текущий mid)
      } else {
          console.log(`Guess was ${guess}. Target is Less`);
          max = midIndex - 1; // Сдвигаем правую границу (исключаем текущий mid)
      }
    }
  
    console.log('Number not found');
    return -1; // Если число отсутствует в массиве
  }
  
  const numbers = [1, 3, 5, 6, 10, 25];
  searchTheNumber(numbers, 10);
  

  
