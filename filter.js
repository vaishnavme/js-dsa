const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const output = arr.filter((item) => item % 2 === 0);

Array.prototype.myFilter = function (callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (callback.call(null, this[i], i, this)) {
      result.push(this[i]);
    }
  }

  return result;
};

const output = arr.myFilter((item) => item % 2 === 0);
console.log(output);
