const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const sum = arr.reduce((acc, curr) => acc + curr, 20);

Array.prototype.customReduce = function (callbackFn, initialValue) {
  let acc = initialValue;

  for (let i = 0; i < this.length; i++) {
    if (typeof acc === "undefined") {
      acc = this[i];
    } else {
      acc = callbackFn.call(null, acc, this[i], i, this);
    }
  }

  return acc;
};

const sum2 = arr.customReduce((acc, curr) => acc + curr, 20);

console.log("reduce: ", sum);
console.log("customReduce: ", sum2);
