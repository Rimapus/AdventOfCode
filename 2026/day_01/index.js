const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(/\r?\n/).map(Number);


console.log("AoC 2026 Day 1:");

let IDsCount = {};
input.forEach(elem => IDsCount[elem] ? IDsCount[elem] += 1 : IDsCount[elem] = 1);
IDsCount = Object.entries(IDsCount).map(elem => [+elem[0], elem[1]]).sort((a, b) => b[1] - a[1]);

// Part 1
console.log(`Part 1 answer: ${IDsCount.slice(0, 3).reduce((a, b) => a * b[0], 1)}`); // 114404778


// Part 2
console.log(`Part 2 answer: ${IDsCount.slice(IDsCount.length - 3, IDsCount.length).reduce((a, b) => a * b[0], 1)}`); // 301848182
