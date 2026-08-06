function quickSort (list) {
    if (list.length < 2) return list
    const mainNum = list[0];
    const less = list.slice(1).filter(num => num < mainNum);
    const more = list.slice(1).filter(num => num >= mainNum);
    // console.log(less, mainNum, more)
    return [...quickSort(less), mainNum, ...quickSort(more)];
}
const list = [1, 0, 10, -2, 9, 9, -3, 5];
console.log(quickSort(list))