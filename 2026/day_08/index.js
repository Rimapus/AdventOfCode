const fs = require("fs");
let input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

input = input.split(/\r?\n/).map(elem => elem.split(" ").at(-1));
input[1] = +input[1];
input[2] = +input[2];


console.log("AoC 2026 Day 8:");

function findPassword(start, length) {
    const stepCount = Math.floor((-1 + Math.sqrt(1 + 8 * (start + length))) / 2);

    let answer = "";
    for (let passwordIndex = start; passwordIndex < start + length; passwordIndex++) {
        let position = passwordIndex;

        for (let i = stepCount; i >= 0; i--) {
            const length = input[0].length + (i + 1) * (i + 2) / 2;
            if (length >= position && length - i - 1 < position) {
                const diff = length - position;
                position = i + diff + 1;
                continue;
            }
        }

        answer += input[0][position - 1];
    }
    return answer;
}

// Part 1
console.log(`Part 1 answer: ${findPassword(input[1], input[2])}`); // sgpnwrsgjdgpdrsg


// Part 2
console.log(`Part 2 answer: ${findPassword(input[1] + 100000000000000, input[2])}`); // wrrdpgjdnwgsgjdn
