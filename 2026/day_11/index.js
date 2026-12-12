const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(/\r?\n/).map(elem => elem.split(" "));
input.forEach(elem => {
    elem.splice(0, 2);
});


console.log("AoC 2026 Day 11:");

// Part 1
let acc = 2026;
for (const instruction of input) {
    if (instruction.length > 3) {
        if (instruction[5] === "<" && acc >= +instruction[6]) {
            continue;
        }
        if (instruction[5] === ">" && acc <= +instruction[6]) {
            continue;
        }
    }
    if (instruction[1] === "+") {
        acc += +instruction[2];
        continue;
    }
    acc = +instruction[0] - acc;
}
console.log(`Part 1 answer: ${acc}`); // 72868401


// Part 2
function mergeRanges(ranges) {
    const sorted = ranges.sort((a, b) => a[0] - b[0]);

    const merged = [];
    for (const [start, end] of sorted) {
        const last = merged.at(-1);

        if (last && start <= last[1] + 1) {
            last[1] = Math.max(last[1], end);
            continue;
        }
        merged.push([start, end]);
    }

    return merged;
}

let ranges = [[2026, 2026]];
for (const instruction of input.toReversed()) {
    if (instruction.length === 3) {
        if (instruction[1] === "+") {
            ranges = ranges.map(elem => [elem[0] - +instruction[2], elem[1] - +instruction[2]]);
            continue;
        }
        ranges = ranges.map(elem => [+instruction[0] - elem[1], +instruction[0] - elem[0]]);
        continue;
    }

    const newRanges = [];
    for (const range of ranges) {
        let solution1, solution2;
        if (instruction[1] === "+") {
            solution1 = range[0] - +instruction[2];
            solution2 = range[1] - +instruction[2];
        } else {
            solution1 = +instruction[0] - range[1];
            solution2 = +instruction[0] - range[0];
        }

        const limit = +instruction[6];

        if (instruction[5] === "<") {
            if (solution1 < limit) {
                newRanges.push([solution1, Math.min(solution2, limit - 1)]);
            }
            if (range[1] >= limit) {
                newRanges.push([Math.max(range[0], limit), range[1]]);
            }
            continue;
        }

        if (solution2 > limit) {
            newRanges.push([Math.max(solution1, limit + 1), solution2]);
        }
        if (range[0] <= limit) {
            newRanges.push([range[0], Math.min(range[1], limit)]);
        }
    }
    ranges = mergeRanges(newRanges);
}

console.log(`Part 2 answer: ${ranges.reduce((sum, [start, end]) => sum + end - start + 1, 0)}`); // 164736385483806
