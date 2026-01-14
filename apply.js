const person = {
  name: "Vaishnav",
};

function displayName(...args) {
  console.log("Name: ", this.name);
  console.log("Age: ", args[0]);
  console.log("City ", args[1]);
}

Function.prototype.customApply = function (context, args) {
  if (!Array.isArray(args)) {
    throw new Error("arguments should of type array");
  }

  context = context ?? globalThis;

  const fnSymbol = Symbol("fn");
  context[fnSymbol] = this;

  const result = args ? context[fnSymbol](...args) : context[fnSymbol];
  delete context[fnSymbol];

  return result;
};

displayName.apply(person, [25, "Mumbai"]);
displayName.customApply(person, [24, "Pune"]);
