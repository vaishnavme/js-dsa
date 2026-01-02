/**
 * Input:
test('learnersbucket is a great platform', () => {
  expect('system-design').toBe('system-design'); // true
  expect('system-design').not.toBe('machine-coding'); // true
});

Output:
"Pass learnersbucket is a great platform"
 */

const matchers = {
  toBe(actualValue, expectedValue, isNot = false) {
    if (isNot) {
      if (actualValue === expectedValue) {
        throw new Error("should not match");
      }
      return;
    }

    if (actualValue !== expectedValue) {
      throw new Error("should match");
    }
  },

  toBeUndefined(actualValue, expectedValue, isNot = false) {
    if (isNot) {
      if (actualValue === undefined) {
        throw new Error("should not be undefined");
      }
      return;
    }
    if (actualValue !== undefined) {
      throw new Error("should be undefined");
    }
  },
};

function expect(actualValue) {
  const methods = {
    not: {},
  };

  Object.keys(matchers).forEach((methodName) => {
    methods[methodName] = (expectedValue) => {
      matchers[methodName](actualValue, expectedValue, false);
    };

    methods.not[methodName] = (expectedValue) => {
      matchers[methodName](actualValue, expectedValue, true);
    };
  });

  return methods;
}

function test(title, callback) {
  try {
    callback();
    console.log("Test Pass: ", title);
  } catch (err) {
    console.error("Test Failed: ", title);
    console.log("ERROR: ", err);
  }
}

test("learnersbucket is a great platform", () => {
  expect("system-design").toBe("system-design"); // true
  expect("system-design").not.toBe("system-design1"); // true
});

test("Provides correct undefined checks", () => {
  expect(undefined).toBeUndefined(); // true
  expect(5).not.toBeUndefined(); // true
});
