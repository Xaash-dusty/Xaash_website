function findSmallestNumber (arr) {
    let smallestNumber = arr[0];
    let indexSmallestNumber = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < smallestNumber) {
            smallestNumber = arr[i];
            indexSmallestNumber = i;
        }
    }
    return indexSmallestNumber;
}
// console.log(findSmallestNumber([4, 9, 0, -2]))

function sortingArr (arr) {
    const result = [];
    const copyArr = [...arr];
    for (let i = 0; i < arr.length; i++) {
        const smallestIndex = findSmallestNumber(copyArr);
        result.push(copyArr.splice(smallestIndex, 1)[0]);
    }

    return result;
}
console.log(sortingArr([4, 9, 0, -2, 7, 2.5, 1]));