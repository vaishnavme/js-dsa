/**
 * For Each polyfill
 */

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const output = [];

// arr.forEach((item, index) => {
//   output.push(item + index);
// });
// console.log(output);

Array.prototype.myForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    callback.call(null, this[i], i, this);
  }
};

arr.myForEach((item, index) => {
  output.push(item + index);
});
console.log(output);
