const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const output = arr.map((item, index) => item * index);

Array.prototype.myMap = function (callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    result.push(callback.call(null, this[i], i, this));
  }

  return result;
};

const output = arr.myMap((item, index) => item * index);
console.log(output);
