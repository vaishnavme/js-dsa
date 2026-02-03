function throttle(callbackFn, delay = 500) {
  let timer;
  let lastCallTime = 0;

  return function (...args) {
    const currentTime = Date.now();
    const diffTime = currentTime - lastCallTime;
    const remDelay = delay - diffTime;

    function invoke() {
      callbackFn.call(this, ...args);
      lastCallTime = Date.now();
    }

    if (remDelay > 0) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        invoke();
      }, remDelay);
    } else {
      invoke();
    }
  };
}
