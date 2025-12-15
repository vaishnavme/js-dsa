/**
 * Promise.all
 * - Return resolved promise once all promises are resolved.
 * - return rejection if any of the promise is rejected
 */

const p1 = new Promise((resolve, reject) => resolve("Started"));
const p2 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Computing");
  }, 2000)
);
const p3 = new Promise((resolve, reject) => resolve("Loading"));
const p4 = new Promise((resolve, reject) => resolve("Returned"));
// const e1 = new Promise((resolve, reject) => reject("Rejected!!"));

const promiseList = [p1, p2, p3, p4];

// Promise.all(promiseList).then((res) => console.log(res));

Promise.myAll = function (tasks) {
  return new Promise((resolve, reject) => {
    if (!tasks || typeof tasks[Symbol.iterator] !== "function") {
      reject("argument is not iterable");
      return;
    }

    const results = [];
    const taskSize = Array.from(tasks).length;
    let completeCount = 0;

    Array.from(tasks).forEach((task, index) => {
      Promise.resolve(task)
        .then((res) => {
          results[index] = res;
          completeCount++;

          if (completeCount === taskSize) {
            resolve(results);
          }
        })
        .catch(reject);
    });
  });
};

Promise.myAll(promiseList).then((res) => console.log(res));
