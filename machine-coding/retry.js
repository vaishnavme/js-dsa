/**
 * Retries a given asynchronous function a specified number of times with a delay between attempts.
 *
 * @param {Function} fn - The asynchronous function to retry. Should return a Promise.
 * @param {number} retries - The number of times to retry the function.
 * @param {number} delay - The delay in milliseconds between retries.
 */

const wait = async (delay) => {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, delay);
  });
};

const retryWithDelay = async (asyncFn, retry = 2, delay = 2000) => {
  try {
    return await asyncFn();
  } catch (err) {
    if (retry <= 0) {
      return Promise.reject(new Error(`retries complete: error: ${err}`));
    }

    await wait(delay);
    return retryWithDelay(asyncFn, retry - 1, delay);
  }
};

const getTestFunc = () => {
  let callCounter = 0;
  return async () => {
    callCounter += 1;
    // if called less than 5 times
    // throw error
    if (callCounter < 5) {
      throw new Error("Not yet");
    }
  };
};

// Test the code
const test = async () => {
  await retryWithDelay(getTestFunc(), 10, 1000);
  console.log("success");
  await retryWithDelay(getTestFunc(), 3, 1200);
  console.log("will fail before getting here");
};

// Print the result
test().catch(console.error);
