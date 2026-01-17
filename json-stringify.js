// Example usage and test cases
const obj = {
  a: 1,
  b: "text",
  c: true,
  d: null,
  e: [1, 2, "three", null],
  f: { nested: "object" },
  g: undefined,
  h: function () {},
  i: Symbol("sym"),
};

function stringify(value) {
  if (value === null) return "null";

  if (typeof value === "string") return `"${value}"`;

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    const arr = value.map((val) => stringify(val));
    return `[${arr.join(",")}]`;
  }

  if (typeof value === "object") {
    const result = [];

    for (key in value) {
      if (
        typeof value[key] !== "undefined" &&
        typeof value[key] !== "symbol" &&
        typeof value[key] !== "function"
      ) {
        const resultString = `${stringify(key)}:${stringify(value[key])}`;
        result.push(resultString);
      }
    }
    return `{${result.join(",")}}`;
  }

  return undefined;
}
console.log("original: ", JSON.stringify(obj));
console.log("\ncustom: ", stringify(obj));

console.log(JSON.stringify(obj) === stringify(obj));
