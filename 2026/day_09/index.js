const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(/\r?\n/).map(elem => elem.split(""));


console.log("AoC 2026 Day 9:");

function isConnectedUp(cell) {
    if (cell === "." || cell === "J" || cell === "L" || cell === "|") {
        return true;
    }
    return false;
}

function isConnectedRight(cell) {
    if (cell === "." || cell === "L" || cell === "F" || cell === "-") {
        return true;
    }
    return false;
}

function isConnectedDown(cell) {
    if (cell === "." || cell === "7" || cell === "F" || cell === "|") {
        return true;
    }
    return false;
}

function isConnectedLeft(cell) {
    if (cell === "." || cell === "7" || cell === "J" || cell === "-") {
        return true;
    }
    return false;
}

function deductCell(pcb, x, y, beSmart = false) {
    const up = pcb[y - 1]?.[x] ?? "#";
    const right = pcb[y]?.[x + 1] ?? "#";
    const down = pcb[y + 1]?.[x] ?? "#";
    const left = pcb[y]?.[x - 1] ?? "#";

    let upConnected = isConnectedDown(up);
    let rightConnected = isConnectedLeft(right);
    let downConnected = isConnectedUp(down);
    let leftConnected = isConnectedRight(left);

    if (beSmart) {
        const blocked = [];
        if (upConnected && up !== ".") {
            blocked.push(followCircuit(pcb, x, y - 1, [x, y]));
        }

        if (rightConnected && right !== ".") {
            blocked.push(followCircuit(pcb, x + 1, y, [x, y]));
        }

        if (downConnected && down !== ".") {
            blocked.push(followCircuit(pcb, x, y + 1, [x, y]));
        }

        if (leftConnected && left !== ".") {
            blocked.push(followCircuit(pcb, x - 1, y, [x, y]));
        }

        upConnected = upConnected && !blocked.some(elem => elem[0] === x && elem[1] === y - 1);
        rightConnected = rightConnected && !blocked.some(elem => elem[0] === x + 1 && elem[1] === y);
        downConnected = downConnected && !blocked.some(elem => elem[0] === x && elem[1] === y + 1);
        leftConnected = leftConnected && !blocked.some(elem => elem[0] === x - 1 && elem[1] === y);
    }

    if ((leftConnected && downConnected && (!upConnected) && (!rightConnected)) ||
        ((leftConnected && left !== ".") && (downConnected && down !== ".") && (up === ".") && (!rightConnected)) ||
        ((leftConnected && left !== ".") && (downConnected && down !== ".") && (!upConnected) && (right === ".")) ||
        ((leftConnected && left !== ".") && (downConnected && down !== ".") && (up === ".") && (right === "."))) {
        return "7";
    }

    if ((upConnected && leftConnected && (!rightConnected) && (!downConnected)) ||
        ((upConnected && up !== ".") && (leftConnected && left !== ".") && (right === ".") && (!downConnected)) ||
        ((upConnected && up !== ".") && (leftConnected && left !== ".") && (!rightConnected) && (down === ".")) ||
        ((upConnected && up !== ".") && (leftConnected && left !== ".") && (right === ".") && (down === "."))) {
        return "J";
    }

    if ((upConnected && rightConnected && (!leftConnected) && (!downConnected)) ||
        ((upConnected && up !== ".") && (rightConnected && right !== ".") && (left === ".") && (!downConnected)) ||
        ((upConnected && up !== ".") && (rightConnected && right !== ".") && (!leftConnected) && (down === ".")) ||
        ((upConnected && up !== ".") && (rightConnected && right !== ".") && (left === ".") && (down === "."))) {
        return "L";
    }

    if ((rightConnected && downConnected && (!leftConnected) && (!upConnected)) ||
        ((rightConnected && right !== ".") && (downConnected && down !== ".") && (left === ".") && (!upConnected)) ||
        ((rightConnected && right !== ".") && (downConnected && down !== ".") && (!leftConnected) && (up === ".")) ||
        ((rightConnected && right !== ".") && (downConnected && down !== ".") && (left === ".") && (up === "."))) {
        return "F";
    }

    if ((upConnected && downConnected && (!leftConnected) && (!rightConnected)) ||
        ((upConnected && up !== ".") && (downConnected && down !== ".") && (left === ".") && (!rightConnected)) ||
        ((upConnected && up !== ".") && (downConnected && down !== ".") && (!leftConnected) && (right === ".")) ||
        ((upConnected && up !== ".") && (downConnected && down !== ".") && (left === ".") && (right === "."))) {
        return "|";
    }

    if ((leftConnected && rightConnected && (!upConnected) && (!downConnected)) ||
        ((leftConnected && left !== ".") && (rightConnected && right !== ".") && (up === ".") && (!downConnected)) ||
        ((leftConnected && left !== ".") && (rightConnected && right !== ".") && (!upConnected) && (down === ".")) ||
        ((leftConnected && left !== ".") && (rightConnected && right !== ".") && (up === ".") && (down === "."))) {
        return "-";
    }

    return null;
}

function getCellPrintTime(cell, x, y) {
    const positionFactor = 1 + (x * 1000) + y;

    switch (cell) {
        case "|":
            return 2 * positionFactor;
        case "-":
            return 3 * positionFactor;
        case "F":
            return 5 * positionFactor;
        case "7":
            return 7 * positionFactor;
        case "L":
            return 11 * positionFactor;
        case "J":
            return 13 * positionFactor;
        default:
            return 0;
    }
}

function getPCBPrintTime(pcb) {
    let printTime = 0;
    for (let i = 0; i < pcb.length; i++) {
        for (let j = 0; j < pcb[0].length; j++) {
            printTime += getCellPrintTime(pcb[i][j], j, i);
        }
    }
    return printTime;
}

// Part 1
let changed = 1;
while (changed !== 0) {
    changed = 0;
    for (let i = 0; i < input.length; i++) {
        for (let j = 0; j < input[0].length; j++) {
            if (input[i][j] !== ".") {
                continue;
            }

            const newCell = deductCell(input, j, i, false);
            if (!newCell) {
                continue;
            }

            input[i][j] = newCell;
            changed++;
        }
    }
}

console.log(`Part 1 answer: ${getPCBPrintTime(input)}`); // 8055225925


// Part 2
function followCircuit(pcb, x, y, origin) {
    let previous = origin;
    let current = [x, y];

    let cell = pcb[current[1]]?.[current[0]];
    while (cell !== "." && cell !== "#") {
        let newCurrent = [];
        switch (cell) {
            case "|":
                if (current[0] !== previous[0] || current[1] - 1 !== previous[1]) {
                    newCurrent = [current[0], current[1] - 1];
                    break;
                }
                newCurrent = [current[0], current[1] + 1];
                break;
            case "-":
                if (current[0] - 1 !== previous[0] || current[1] !== previous[1]) {
                    newCurrent = [current[0] - 1, current[1]];
                    break;
                }
                newCurrent = [current[0] + 1, current[1]];
                break;
            case "F":
                if (current[0] + 1 !== previous[0] || current[1] !== previous[1]) {
                    newCurrent = [current[0] + 1, current[1]];
                    break;
                }
                newCurrent = [current[0], current[1] + 1];
                break;
            case "7":
                if (current[0] - 1 !== previous[0] || current[1] !== previous[1]) {
                    newCurrent = [current[0] - 1, current[1]];
                    break;
                }
                newCurrent = [current[0], current[1] + 1];
                break;
            case "L":
                if (current[0] !== previous[0] || current[1] - 1 !== previous[1]) {
                    newCurrent = [current[0], current[1] - 1];
                    break;
                }
                newCurrent = [current[0] + 1, current[1]];
                break;
            case "J":
                if (current[0] !== previous[0] || current[1] - 1 !== previous[1]) {
                    newCurrent = [current[0], current[1] - 1];
                    break;
                }
                newCurrent = [current[0] - 1, current[1]];
                break;
        }
        previous = [...current];
        current = [...newCurrent];
        cell = pcb[current[1]][current[0]];
    }

    return current;
}

changed = 1;
while (changed !== 0) {
    changed = 0;
    for (let i = 0; i < input.length; i++) {
        for (let j = 0; j < input[0].length; j++) {
            if (input[i][j] !== ".") {
                continue;
            }

            const newCell = deductCell(input, j, i, false) ??
                deductCell(input, j, i, true);
            if (!newCell) {
                continue;
            }

            input[i][j] = newCell;
            changed++;
        }
    }
}

console.log(`Part 2 answer: ${getPCBPrintTime(input)}`); // 8748049684
