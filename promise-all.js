/**
 * Promise.all
 * - Return resolved promise once all promises are resolved.
 * - return rejection if any of the promise is rejected
 */

const p1 = new Promise((resolve, reject) => resolve("Started"));
const p2 = new Promise((resolve, reject) => resolve("Computing"));
const p3 = new Promise((resolve, reject) => resolve("Loading"));
const p4 = new Promise((resolve, reject) => resolve("Returned"));
// const e1 = new Promise((resolve, reject) => reject("Rejected!!"));

const promiseList = [p1, p2, p3, p4];

Promise.customAll = function (tasks) {
  return new Promise((resolve, reject) => {
    if (!tasks || typeof tasks[Symbol.iterator] !== "function") {
      reject("argument is not iterable");
      return;
    }

    const taskList = Array.from(tasks);
    const results = [];

    if (taskList.length === 0) {
      return resolve([]);
    }

    let resolvedCount = 0;
    let hasRejected = false;

    taskList.forEach((task, index) => {
      Promise.resolve(task)
        .then((res) => {
          if (hasRejected) return;

          resolvedCount++;
          results[index] = res;

          if (resolvedCount === taskList.length) {
            resolve(results);
          }
        })
        .catch((err) => {
          hasRejected = true;
          reject(err);
        });
    });
  });
};

Promise.customAll(promiseList)
  .then((res) => console.log("result: ", res))
  .catch((err) => console.log("error: ", err));
