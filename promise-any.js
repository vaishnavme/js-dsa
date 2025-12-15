/**
 * Promise.any
 *
 * - return first promise that is resolved and ignores rejected.
 * - only return rejected promises if all promises are rejected
 */

const p1 = new Promise((resolve, reject) =>
  setTimeout(() => {
    reject("Started");
  }, 3000)
);
const p2 = new Promise((resolve, reject) =>
  setTimeout(() => {
    reject("Computing");
  }, 2000)
);
const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Loading");
  }, 500);
});
const p4 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Returned");
  }, 1000);
});

const promiseList = [p1, p2, p3, p4];

// Promise.any(promiseList).then((res) => console.log(res));

Promise.myAny = function (tasks) {
  return new Promise((resolve, reject) => {
    if (!tasks || typeof tasks[Symbol.iterator] !== "function") {
      reject(new AggregateError([], "All promises were rejected"));
      return;
    }

    if (tasks.length === 0) {
      reject(new AggregateError([], "All promises were rejected"));
      return;
    }

    const rejections = [];
    const taskSize = Array.from(tasks).length;
    let rejectionCount = 0;

    Array.from(tasks).forEach((task, index) => {
      Promise.resolve(task)
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          rejections[index] = err;
          rejectionCount++;

          if (rejectionCount === taskSize) {
            reject(rejections);
          }
        });
    });
  });
};

Promise.myAny([])
  .then((res) => console.log(res))
  .catch((err) => console.log("Err: ", err));
