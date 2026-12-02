// Read File to get Numbers
const fs = require('fs');
const file = fs.readFileSync('./real.txt', 'utf-8');
const num = file.split(/\r?\n/);
const numArray = [];
num.forEach( (value) => {numArray.push(parseInt(value))});

// Count every duplicate
const numHash = numArray.reduce((a, b) => a.set(b, (a.get(b) || 0) + 1), new Map());

// Filter the top most numbers in values
const maxID = Array.from(numHash).sort((a, b) => b[1] - a[1] );
const [firstLargest, secondLargest, thirdLargest] = maxID.slice(0, 3);
console.log(`MAX are:\n${firstLargest[0]}, ${secondLargest[0]}, ${thirdLargest[0]}`);

// Mutiply the three numbers
const resultMax = firstLargest[0] * secondLargest[0] * thirdLargest[0];
console.log(resultMax);

// Part Two: Reverse
const minId = Array.from(numHash).sort((a, b) =>   a[1] - b[1]);
const [firstSmallest, secondSmallest, thirdSmallest] = minId.slice(0, 3);
const resultMin = firstSmallest[0] * secondSmallest[0] * thirdSmallest[0];
console.log(`MIN are:\n${firstSmallest[0]}, ${secondSmallest[0]}, ${thirdSmallest[0]}`);
console.log(resultMin);