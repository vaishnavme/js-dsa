/**
 * For Each polyfill
 */

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const output = [];
const output2 = [];

arr.forEach((num, index) => output.push(num + index));

Array.prototype.customForEach = function (callbackFn) {
  for (let i = 0; i < this.length; i++) {
    callbackFn.call(null, this[i], i, this);
  }
};

arr.customForEach((num, index) => output2.push(num + index));

console.log("forEach: ", output);
console.log("customForEach: ", output2);
