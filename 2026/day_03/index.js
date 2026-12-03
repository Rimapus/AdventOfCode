const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(/\r?\n/).map(elem => elem.split(""));


console.log("AoC 2026 Day 3:");

function countSquares(i, j, rotate = false) {
    let squareCount = 0;

    let squareSize = 1;
    let offset = 0;
    while (i + squareSize < input.length && j + squareSize - offset < input[0].length) {
        offset = 0;
        while ((!rotate && offset < 1) || (rotate && offset < squareSize)) {
            const topRight = input[i + offset][j + squareSize - offset];
            const bottomLeft = input[i + squareSize - offset][j - offset];
            const bottomRight = input[i + squareSize][j + squareSize - (2 * offset)];

            if (topRight === "#" && bottomLeft === "#" && bottomRight === "#") {
                squareCount++;
            }
            offset++;
        }
        squareSize++;
    }

    return squareCount;
}

// Part 1
let squareCount = 0;
for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input[0].length; j++) {
        if (input[i][j] !== "#") {
            continue;
        }

        squareCount += countSquares(i, j, false);
    }
}
console.log(`Part 1 answer: ${squareCount}`); // 411


// Part 2
squareCount = 0;
for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input[0].length; j++) {
        if (input[i][j] !== "#") {
            continue;
        }

        squareCount += countSquares(i, j, true);
    }
}
console.log(`Part 2 answer: ${squareCount}`); // 2730
