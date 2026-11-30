
let arr = [1, 3, 5, 10, 43, 55, 78, 89, 99, 101]
let prompt = require('prompt-sync')()
let target = Number(prompt("enter the target element "))

let index = -1


let start = 0
let end = arr.length - 1;

while (start <= end) {

    let mid = Math.floor((start + end) / 2)

    if (arr[mid] === target) {
        index = mid
        break;
    }
    else if (arr[mid] < target) {
        start = mid + 1
    }
    else {
        end = mid - 1
    }

}

console.log(index === -1 ? "not found" : `element found at index ${index}`)