

let arr = [50, 20, 96, 45, 63, 12, 54, 2, 5, 1]
let prompt = require('prompt-sync')()
let target = Number(prompt("enter the target element "))

let index = -1
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        index = i
        break;
    }
    console.log(i)
}


console.log(index === -1 ? "not found" : `element found at  ${index} index `)