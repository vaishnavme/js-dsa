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
    resolve("Loading");
  }, 500);
});
const p4 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Returned");
  }, 1000);
});

const promiseList = [p1, p2, p3, p4];

// Promise.allSettled([]).then((res) => console.log("res: ", res));

Promise.myAllSettled = function (tasks) {
  return new Promise((resolve, reject) => {
    if (!tasks || typeof tasks[Symbol.iterator] !== "function") {
      reject("argument is not iterable");
      return;
    }

    const results = [];
    const list = Array.from(tasks);
    const statusFlag = {
      fulfilled: "fulfilled",
      rejected: "rejected",
    };

    let count = 0;

    if (list.length === 0) {
      resolve(results);
      return;
    }

    list.forEach((task, index) => {
      Promise.resolve(task)
        .then((res) => {
          results[index] = {
            status: statusFlag.fulfilled,
            value: res,
          };
        })
        .catch((err) => {
          results[index] = {
            status: statusFlag.rejected,
            reason: err,
          };
        })
        .finally(() => {
          count++;
          if (count === list.length) {
            resolve(results);
          }
        });
    });
  });
};

Promise.myAllSettled(promiseList).then((res) => console.log("res: ", res));
