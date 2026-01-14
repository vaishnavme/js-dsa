/**
 * Promise-race
 *
 * - return first fulfilled or rejected promise
 */

const p1 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Started");
  }, 3000)
);
const p2 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Computing");
  }, 2000)
);
const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Loading");
  }, 5000);
});
const p4 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Returned");
  }, 1000);
});

const promiseList = [p1, p2, p3, p4];

Promise.customRace = function (tasks) {
  return new Promise((resolve, reject) => {
    if (typeof tasks[Symbol.iterator] !== "function") {
      return reject("Arguments is not iterable");
    }

    const taskList = Array.from(tasks);

    taskList.forEach((task) => {
      Promise.resolve(task)
        .then((res) => resolve(res))
        .catch((err) => reject(err));
    });
  });
};

Promise.customRace(promiseList)
  .then((res) => console.log("result: ", res))
  .catch((err) => console.log("error: ", err));
