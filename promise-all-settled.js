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

Promise.customAllSettled = function (tasks) {
  return new Promise((resolve, reject) => {
    if (typeof tasks[Symbol.iterator] !== "function") {
      return reject("Arguments is not iterable!");
    }

    const status_flags = {
      fulfilled: "fulfilled",
      rejected: "rejected",
    };

    const taskList = Array.from(tasks);
    const results = [];

    let count = 0;

    if (taskList.length === 0) {
      return resolve(results);
    }

    taskList.forEach((task, index) => {
      Promise.resolve(task)
        .then((res) => {
          results[index] = {
            value: res,
            status: status_flags.fulfilled,
          };
        })
        .catch((err) => {
          results[index] = {
            error: err,
            status: status_flags.rejected,
          };
        })
        .finally(() => {
          count++;

          if (count === taskList.length) {
            resolve(results);
          }
        });
    });
  });
};

Promise.customAllSettled(promiseList).then((res) =>
  console.log("result: ", res)
);
