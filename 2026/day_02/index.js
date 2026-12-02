const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split("");

const PATTERN = ["r", "o", "y", "g", "b", "v"];


console.log("AoC 2026 Day 2:");

// Part 1
let position = 0;
input.forEach(elem => {
    position++;
    for (; PATTERN[position % PATTERN.length] !== elem; position++);
});
console.log(`Part 1 answer: ${position}`); // 3672


// Part 2
position = 0;
while (input.length > 0) {
    const positionColor = PATTERN[position % PATTERN.length];

    const preferences = PATTERN.toReversed();
    while (preferences[0] !== positionColor) {
        preferences.push(preferences.shift());
    }

    for (const preferedIndex in preferences) {
        const prefered = preferences[preferedIndex];

        const index = input.indexOf(prefered);
        if (index !== -1) {
            input.splice(index, 1);
            position += preferences.length - preferedIndex;
            break;
        }
    }
}

console.log(`Part 2 answer: ${position}`); // 5959
