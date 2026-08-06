const list = [1, 0, 10, -2];

function simpleRecursion(n) {
  if (n <= 0) return;
  console.log(n);
  simpleRecursion(n - 1);
}
// simpleRecursion(10);

// Task 4.1
function sum(arr) {
  if (arr.length === 0) return 0;
  // if (arr.length === 1) return arr[0]
  return arr[0] + sum(arr.slice(1));
}
console.log(sum(list)); // 1 + (0 + (10 + (-2))) = 9

// Task 4.2
function countingElement(list) {
  if (list.length === 0) return 0;
  return 1 + countingElement(list.slice(1));
}
console.log(countingElement(list));

// Task 4.3
function findLargestNumber(list) {
  const largestNum = list[0];
  if (list.length === 0) return null;
  const sub_num = findLargestNumber(list.slice(1));
  return largestNum > sub_num ?
    largestNum : sub_num
}
console.log(findLargestNumber(list));
