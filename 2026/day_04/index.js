const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(/\r?\n/);


console.log("AoC 2026 Day 4:");

function getColorAtPosition(barcode, instructionLength, position) {
    let colors = barcode.split("").filter((_, i) => i % instructionLength === position);
    colors = colors.filter(elem => elem !== "?");

    if (!colors.every(elem => elem === colors[0])) {
        return null;
    }

    return colors[0] ?? "?";
}

function findInstruction(barcode) {
    let valid = false;
    const instruction = [];
    for (let instructionLength = 0; !valid; instructionLength++) {
        for (let i = 0; i < instructionLength; i++) {
            const color = getColorAtPosition(barcode, instructionLength, i);

            if (color === null) {
                break;
            }

            instruction[i] = color;

            if (i === instructionLength - 1) {
                valid = true;
            }
        }
    }

    return instruction;
}

// Part 1
console.log(`Part 1 answer: ${input.reduce((a, b) => a + findInstruction(b).length, 0)}`); // 7835


// Part 2
console.log(`Part 2 answer: ${findInstruction(input.join("")).length}`); // 1832
