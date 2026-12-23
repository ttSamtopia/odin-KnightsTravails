import { getMoves } from "./knight.js";

console.log("Corner [0,0], expect 2:");
console.log(getMoves([0, 0]));

console.log("Edge [0,3], expect 4:");
console.log(getMoves([0, 3]));

console.log("Middle [3,3], expect 8:");
console.log(getMoves([3, 3]));