const input = [1, [2, [3, [4, 5]]], 6];

Array.prototype.customFlat = function (depth = 1) {
  const array = this;

  const flattern = (arr, currentDepth) => {
    if (currentDepth <= 0) return arr.slice(); // return shallow copy

    const result = [];

    arr.forEach((item) => {
      if (Array.isArray(item)) {
        result.push(...flattern(item, currentDepth - 1));
      } else {
        result.push(item);
      }
    });

    return result;
  };

  const flatArray = flattern(array, depth);

  return flatArray;
};
