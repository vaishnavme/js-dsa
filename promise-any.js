/**
 * Promise.any
 *
 * - return first promise that is resolved and ignores rejected.
 * - only return rejected promises if all promises are rejected
 */

const p1 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Started");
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

Promise.customAny = function (tasks) {
  return new Promise((resolve, reject) => {
    if (typeof tasks[Symbol.iterator] !== "function") {
      return reject("Argument is not iterable!");
    }

    const taskList = Array.from(tasks);

    let rejectionCount = 0;
    let rejectionResults = [];

    taskList.forEach((task, index) => {
      Promise.resolve(task)
        .then((res) => resolve(res))
        .catch((err) => {
          rejectionCount++;
          rejectionResults[index] = err;

          if (rejectionCount === taskList.length) {
            reject(rejectionResults);
          }
        });
    });
  });
};

Promise.customAny(promiseList)
  .then((res) => console.log("result: ", res))
  .catch((err) => console.log("error: ", err));
