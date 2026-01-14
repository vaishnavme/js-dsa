const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

Array.prototype.customMap = function (callbackFn) {
  const output = [];

  for (let i = 0; i < this.length; i++) {
    const result = callbackFn.call(null, this[i], i, this);
    output.push(result);
  }

  return output;
};

const output = arr.map((num, index) => num * index);
const output2 = arr.customMap((num, index) => num * index);

console.log("map: ", output);
console.log("customMap: ", output2);
