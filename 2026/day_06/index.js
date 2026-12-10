const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(/\r?\n/)
    .map(elem => elem.split("-"))
    .map(elem => [+elem[0], elem[1].split(",").map(Number)]);


console.log("AoC 2026 Day 6:");

const completeNeighbors = JSON.parse(JSON.stringify(input));
for (const [light, connecteds] of completeNeighbors) {
    connecteds.forEach(connected => {
        const connectedLightIndex = completeNeighbors.findIndex(elem => elem[0] === connected);
        if (connectedLightIndex === -1) {
            completeNeighbors.push([connected, [light]]);
            return;
        }

        if (!completeNeighbors[connectedLightIndex][1].includes(light)) {
            completeNeighbors[connectedLightIndex][1].push(light);
        }
    });
};

const grid = [[completeNeighbors.filter(elem => elem[1].length === 2)[0]]];

const position = [0, 0];
let positionDelta = [1, 0];
while (true) {
    const nextEdges = grid[position[1]][position[0]][1]
        .filter(elem => {
            const length = completeNeighbors.find(elem1 => elem1[0] === elem)[1].length;
            return length === 3 || length === 2;
        })
        .filter(elem => !grid.flat().map(elem => elem[0]).includes(elem));

    if (nextEdges.length === 0) {
        break;
    }

    const nextEdge = completeNeighbors.find(elem => elem[0] === nextEdges[0]);

    position[0] += positionDelta[0];
    position[1] += positionDelta[1];

    if (!grid[position[1]]) {
        grid[position[1]] = [];
    }

    grid[position[1]][position[0]] = completeNeighbors.find(elem => elem[0] === nextEdges[0]);

    if (nextEdge[1].length === 2) {
        positionDelta = [-positionDelta[1], positionDelta[0]];
    }
}

for (let i = 1; i < grid.length - 1; i++) {
    for (let j = 1; j < grid[0].length - 1; j++) {
        const upNeighbor = grid[i - 1][j][0];
        const leftNeighbor = grid[i][j - 1][0];

        const newCell = completeNeighbors
            .filter(elem => elem[1].includes(upNeighbor) && elem[1].includes(leftNeighbor))
            .filter(elem => !grid.flat().map(elem => elem[0]).includes(elem[0]))[0];

        grid[i][j] = newCell;
    }
}

// Part 1
console.log(`Part 1 answer: ${grid[Math.floor(grid.length / 2)][Math.floor(grid[0].length / 2)][0]}`); // 1352


// Part 2
function rotateGrid(grid) {
    for (let i = 0; i < grid.length; i++) {
        for (let j = i + 1; j < grid[0].length; j++) {
            [grid[j][i], grid[i][j]] = [grid[i][j], grid[j][i]];
        }
    }

    for (const row of grid) {
        row.reverse();
    }
}

function mirrorGrid(grid) {
    for (const row of grid) {
        row.reverse();
    }
}

const onePosition = [47, 30];
const twoPosition = [29, 59];
const threePosition = [56, 35];

function findAnswer(grid) {
    for (let i = 0; i < 4; i++) {
        let foundOnePosition = [];
        let foundTwoPosition = [];
        let foundThreePosition = [];
        let foundAnswerPosition = [];

        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                if (grid[i][j][0] === 1) {
                    foundOnePosition = [j, i];
                }
                if (grid[i][j][0] === 2) {
                    foundTwoPosition = [j, i];
                }
                if (grid[i][j][0] === 3) {
                    foundThreePosition = [j, i];
                }
                if (grid[i][j][0] === 2026) {
                    foundAnswerPosition = [j, i];
                }
            }
        }

        const offset = [foundOnePosition[0] - onePosition[0], foundOnePosition[1] - onePosition[1]];
        if (foundTwoPosition.toString() === [twoPosition[0] + offset[0], twoPosition[1] + offset[1]].toString() &&
            foundThreePosition.toString() === [threePosition[0] + offset[0], threePosition[1] + offset[1]].toString()) {
            return [foundAnswerPosition[0] - offset[0], foundAnswerPosition[1] - offset[1]];
        }
        rotateGrid(grid);
    }

    return null;
}

let answer = findAnswer(grid);
if (!answer) {
    mirrorGrid(grid);
    answer = findAnswer(grid);
}

console.log(`Part 2 answer: ${answer.join(",")}`); // 34,55
