const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const sum = arr.reduce((acc, curr) => acc + curr, 0);

Array.prototype.myReduce = function (callback, initialValue) {
  let acc = initialValue;

  for (let i = 0; i < this.length; i++) {
    if (typeof acc === "undefined") {
      acc = this[i];
    } else {
      acc = callback.call(null, acc, this[i], i, this);
    }
  }

  return acc;
};

const sum = arr.myReduce((acc, curr) => acc + curr, 10);

console.log(sum);
