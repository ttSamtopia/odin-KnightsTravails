import { getMoves, knightMoves } from "./knight.js";

console.log("Corner [0,0], expect 2:");
console.log(getMoves([0, 0]));

console.log("Edge [0,3], expect 4:");
console.log(getMoves([0, 3]));

console.log("Middle [3,3], expect 8:");
console.log(getMoves([3, 3]));

console.log("One move [0,0] to [2,1], expect 2 squares:");
console.log(knightMoves([0, 0], [2, 1]));

console.log("[0,0] to [1,2], expect [0,0] [1,2]:");
console.log(knightMoves([0, 0], [1, 2]));

console.log("Same square [3,3], expect 1 square:");
console.log(knightMoves([3, 3], [3, 3]));

console.log("Two calls in a row, expect 3 squares each:");
console.log(knightMoves([0, 0], [3, 3]));
console.log(knightMoves([3, 3], [0, 0]));

console.log("[3,3] to [4,3], expect 3 moves:");
knightMoves([3, 3], [4, 3]);

console.log("[0,0] to [7,7], expect 6 moves:");
knightMoves([0, 0], [7, 7]);