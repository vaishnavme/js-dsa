const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

Array.prototype.customFilter = function (callbackFn) {
  const output = [];

  for (let i = 0; i < this.length; i++) {
    if (callbackFn.call(null, this[i], i, this)) {
      output.push(this[i]);
    }
  }

  return output;
};

const output = arr.filter((num) => num % 2 === 0);
const output2 = arr.customFilter((num) => num % 2 === 0);

console.log("filter: ", output);
console.log("customFilter: ", output);
