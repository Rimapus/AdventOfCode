const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(" ");


console.log("AoC 2026 Day 5:");

function pushButton(value, button) {
    let match = new RegExp(/^\[(\d+)\]$/).exec(button);
    if (match) {
        return (value * 10) + +match[1];
    }

    match = new RegExp(/^\[\*(\d+)\]$/).exec(button);
    if (match) {
        return value * +match[1];
    }

    match = new RegExp(/^\[\/(\d+)\]$/).exec(button);
    if (match) {
        return Math.floor(value / +match[1]);
    }

    match = new RegExp(/^\[(\d+)->(\d+)\]$/).exec(button);
    if (match) {
        return +value.toString().replaceAll(match[1], match[2]);
    }

    if (button === "[oct]") {
        return +value.toString(8);
    }

    if (button === "[bksp]") {
        return Math.floor(value / 10);
    }
}

// Part 1
let numbers = new Set([0]);
for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input.length; j++) {
        for (let k = 0; k < input.length; k++) {
            const a = pushButton(0, input[i]);
            const b = pushButton(a, input[j]);
            const c = pushButton(b, input[k]);

            numbers.add(a);
            numbers.add(b);
            numbers.add(c);
        }
    }
}
console.log(`Part 1 answer: ${Array.from(numbers.keys()).reduce((a, b) => a + b)}`); // 19872


// Part 2
numbers = new Set([0]);
function search(button, value) {
    value = pushButton(value, input[button]);

    if (value.toString().length > 4 || numbers.has(value)) {
        return;
    }

    numbers.add(value);

    for (let i = 0; i < input.length; i++) {
        search(i, value);
    }
}

for (let i = 0; i < input.length; i++) {
    search(i, 0);
}

console.log(`Part 2 answer: ${Array.from(numbers.keys()).reduce((a, b) => a + b)}`); // 38115539
