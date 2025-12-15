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
  }, 500);
});
const p4 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Returned");
  }, 1000);
});

const promiseList = [p1, p2, p3, p4];

// Promise.race([])
//   .then((res) => console.log("res: ", res))
//   .catch((err) => console.log("err: ", err));

Promise.myRace = function (tasks) {
  return new Promise((resolve, reject) => {
    if (!tasks || typeof tasks[Symbol.iterator] !== "function") {
      reject("argument is not iterable");
      return;
    }

    Array.from(tasks).forEach((task) => {
      Promise.resolve(task).then(resolve).catch(reject);
    });
  });
};

Promise.myRace(promiseList)
  .then((res) => console.log("res: ", res))
  .catch((err) => console.log("err: ", err));
