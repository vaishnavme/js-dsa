function debounce(fn, delay = 500) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.call(null, ...args);
    }, delay);
  };
}

/* Debounce immediately */

function debounceCall(fn, delay = 500, immediate = false) {
  let timer;
  return function (...args) {
    const callNow = immediate && !timer;
    clearTimeout(timer);

    if (callNow) {
      fn(...args);
    }

    timer = setTimeout(() => {
      timer = null;
      if (!callNow) {
        fn(...args);
      }
    }, delay);
  };
}

// Test function
function testFunction(message) {
  console.log(`${new Date().toISOString()}: ${message}`);
}

// Create debounced version
const debouncedTest = debounce(testFunction, 1000);

console.log("Testing debounce function:");
console.log("Calling debounced function 5 times quickly...");

// Rapid fire calls - only the last one should execute
debouncedTest("Call 1");
debouncedTest("Call 2");
debouncedTest("Call 3");
debouncedTest("Call 4");
debouncedTest("Call 5 - This should be the only one printed");

console.log("Waiting for debounced function to execute...");

// Test with spacing
setTimeout(() => {
  console.log("\nTesting with spaced calls:");
  debouncedTest("First spaced call");

  setTimeout(() => {
    debouncedTest("Second spaced call (should cancel first)");
  }, 500);

  setTimeout(() => {
    debouncedTest("Third spaced call (should execute after 1s)");
  }, 1200);
}, 2000);
