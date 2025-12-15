const person = {
  name: "John Doe",
};

function displayName(age, city) {
  console.log("Name: ", this.name);
  console.log("Age: ", age);
  console.log("City: ", city);
}

// displayName.apply(person, [25, "Pune"]);

Function.prototype.myApply = function (context, args) {
  if (args != null && !Array.isArray(args)) {
    throw new TypeError("CreateListFromArrayLike called on non-object");
  }

  context = context ?? globalThis;

  const fnSymbol = Symbol("fn");
  context[fnSymbol] = this;

  const result = args ? context[fnSymbol](...args) : context[fnSymbol]();

  delete context[fnSymbol];
  return result;
};

displayName.myApply(person, [25, "Pune"]);
